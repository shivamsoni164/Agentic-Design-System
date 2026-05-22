/**
 * Figma Design System Extractor
 * Works with ANY Figma design system — private or community.
 *
 * Usage:
 *   node extract.js --token=YOUR_FIGMA_TOKEN --file=YOUR_FILE_KEY
 *
 * Output:
 *   tokens.json      → colors, typography, effects
 *   components.json  → component names, variants, descriptions
 *   summary.md       → human-readable overview for AI agents
 *
 * Get your token:  figma.com → Settings → Personal access tokens
 * Get your file key: from the Figma URL → figma.com/design/FILE-KEY/...
 */

const https = require("https");
const fs = require("fs");

// ─── Config ──────────────────────────────────────────────────────────────────

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => a.replace("--", "").split("="))
);

const TOKEN = args.token || process.env.FIGMA_TOKEN;
const FILE_KEY = args.file || process.env.FIGMA_FILE_KEY;

if (!TOKEN || !FILE_KEY) {
  console.error(`
  ❌  Missing required arguments.

  Usage:
    node extract.js --token=YOUR_FIGMA_TOKEN --file=YOUR_FILE_KEY

  Or set environment variables:
    FIGMA_TOKEN=xxx FIGMA_FILE_KEY=xxx node extract.js

  How to get your token:
    1. Go to figma.com
    2. Click your profile picture → Settings
    3. Scroll to Personal access tokens
    4. Click Generate new token

  How to get your file key:
    From your Figma URL: figma.com/design/THIS-IS-THE-KEY/File-Name
  `);
  process.exit(1);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function get(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "api.figma.com",
      path,
      headers: { "X-Figma-Token": TOKEN },
    };
    https.get(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    }).on("error", reject);
  });
}

function rgbaToHex({ r, g, b, a = 1 }) {
  const toHex = (n) => Math.round(n * 255).toString(16).padStart(2, "0");
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  return a < 1 ? `${hex}${toHex(a)}` : hex;
}

function walk(node, collect) {
  collect(node);
  if (node.children) node.children.forEach((c) => walk(c, collect));
}

// ─── Extractors ──────────────────────────────────────────────────────────────

function extractStyles(styles, styleNodes) {
  const tokens = { colors: {}, typography: {}, effects: {} };

  for (const [id, meta] of Object.entries(styles)) {
    const node = styleNodes[id]?.document;
    if (!node) continue;
    const name = meta.name;

    if (meta.styleType === "FILL" && node.fills?.length) {
      const fill = node.fills[0];
      if (fill.type === "SOLID") {
        tokens.colors[name] = {
          value: rgbaToHex(fill.color),
          opacity: fill.opacity ?? 1,
        };
      } else if (fill.type === "GRADIENT_LINEAR") {
        tokens.colors[name] = {
          value: "gradient",
          stops: fill.gradientStops.map((s) => ({
            color: rgbaToHex(s.color),
            position: s.position,
          })),
        };
      }
    }

    if (meta.styleType === "TEXT" && node.style) {
      const s = node.style;
      tokens.typography[name] = {
        fontFamily: s.fontFamily,
        fontStyle: s.fontStyle,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight:
          s.lineHeightUnit === "PIXELS" ? s.lineHeightPx
          : s.lineHeightPercentFontSize ? `${s.lineHeightPercentFontSize}%`
          : "auto",
        letterSpacing: s.letterSpacing,
      };
    }

    if (meta.styleType === "EFFECT" && node.effects?.length) {
      tokens.effects[name] = node.effects.map((e) => ({
        type: e.type,
        color: e.color ? rgbaToHex(e.color) : null,
        offset: e.offset,
        radius: e.radius,
        spread: e.spread,
      }));
    }
  }

  return tokens;
}

function extractVariables(variables, variableCollections) {
  const result = {};
  for (const collection of Object.values(variableCollections)) {
    result[collection.name] = {};
    for (const varId of collection.variableIds) {
      const variable = variables[varId];
      if (!variable) continue;
      const modeId = collection.defaultModeId;
      const value = variable.valuesByMode[modeId];
      result[collection.name][variable.name] = {
        type: variable.resolvedType,
        value,
        description: variable.description || "",
      };
    }
  }
  return result;
}

function extractComponents(fileData) {
  const components = [];
  const componentSets = fileData.componentSets || {};
  const componentsMeta = fileData.components || {};
  const componentNodes = {};

  walk(fileData.document, (node) => {
    if (node.type === "COMPONENT_SET" || node.type === "COMPONENT") {
      componentNodes[node.id] = node;
    }
  });

  for (const [id, meta] of Object.entries(componentSets)) {
    const node = componentNodes[id];
    const props = {};

    if (node?.children) {
      node.children.forEach((child) => {
        if (child.type === "COMPONENT") {
          const parts = child.name.split(", ");
          parts.forEach((part) => {
            const [key, val] = part.split("=");
            if (key && val) {
              if (!props[key.trim()]) props[key.trim()] = new Set();
              props[key.trim()].add(val.trim());
            }
          });
        }
      });
    }

    const variantCount = node?.children?.filter(c => c.type === "COMPONENT").length || 0;

    components.push({
      id,
      name: meta.name,
      type: "component_set",
      description: meta.description || "",
      variantCount,
      properties: Object.fromEntries(
        Object.entries(props).map(([k, v]) => [k, [...v]])
      ),
      figmaLink: `https://www.figma.com/design/${FILE_KEY}?node-id=${id.replace(":", "-")}`,
    });
  }

  for (const [id, meta] of Object.entries(componentsMeta)) {
    if (componentSets[id]) continue;
    const isChildOfSet = Object.keys(componentSets).some((setId) => {
      const setNode = componentNodes[setId];
      return setNode?.children?.some((c) => c.id === id);
    });
    if (isChildOfSet) continue;

    components.push({
      id,
      name: meta.name,
      type: "component",
      description: meta.description || "",
      variantCount: 1,
      properties: {},
      figmaLink: `https://www.figma.com/design/${FILE_KEY}?node-id=${id.replace(":", "-")}`,
    });
  }

  return components.sort((a, b) => a.name.localeCompare(b.name));
}

// ─── Summary Generator ───────────────────────────────────────────────────────

function generateSummary(file, tokens, variables, components) {
  const colorCount = Object.keys(tokens.colors).length;
  const typCount = Object.keys(tokens.typography).length;
  const variantSetCount = components.filter(c => c.type === "component_set").length;

  const colorGroups = {};
  Object.keys(tokens.colors).forEach((name) => {
    const group = name.split("/")[0].trim();
    if (!colorGroups[group]) colorGroups[group] = 0;
    colorGroups[group]++;
  });

  const lines = [
    `# Design System Summary`,
    ``,
    `**File:** ${file.name}`,
    `**File Key:** \`${FILE_KEY}\``,
    `**Last Modified:** ${file.lastModified}`,
    `**Extracted:** ${new Date().toISOString()}`,
    ``,
    `---`,
    ``,
    `## Tokens`,
    `- **Colors:** ${colorCount} values across ${Object.keys(colorGroups).length} groups`,
    `  - Groups: ${Object.entries(colorGroups).map(([k, v]) => `${k} (${v})`).join(", ")}`,
    `- **Typography:** ${typCount} text styles`,
    `- **Effects:** ${Object.keys(tokens.effects).length} effect styles`,
    ``,
    `---`,
    ``,
    `## Components`,
    `- **Total:** ${components.length} components`,
    `- **With variants:** ${variantSetCount} component sets`,
    ``,
    `### Component List`,
    ...components.map((c) => {
      const props = Object.entries(c.properties)
        .map(([k, v]) => `${k}: [${v.join(", ")}]`)
        .join(" | ");
      return [
        `- **${c.name}** — ${c.variantCount} variant(s)${props ? ` (${props})` : ""}`,
        c.description ? `  > ${c.description}` : null,
      ].filter(Boolean).join("\n");
    }),
    ``,
    `---`,
    ``,
    `## Color Tokens`,
    ...Object.entries(tokens.colors).map(([name, val]) =>
      `- \`${name}\`: ${val.value}${val.opacity < 1 ? ` (${Math.round(val.opacity * 100)}% opacity)` : ""}`
    ),
    ``,
    `---`,
    ``,
    `## Typography Tokens`,
    ...Object.entries(tokens.typography).map(([name, val]) =>
      `- \`${name}\`: ${val.fontFamily} ${val.fontStyle} ${val.fontSize}px / ${val.lineHeight}px lh, weight ${val.fontWeight}`
    ),
  ];

  return lines.join("\n");
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`\n🔍 Extracting design system from Figma...\n`);

  process.stdout.write("  Fetching file structure...");
  const file = await get(`/v1/files/${FILE_KEY}`);
  console.log(" ✓");

  if (file.err) {
    console.error(`\n❌ Figma API error: ${file.err}`);
    console.error("   Check your token and file key and try again.");
    process.exit(1);
  }

  const styleIds = Object.keys(file.styles || {});
  let styleNodes = {};

  if (styleIds.length > 0) {
    process.stdout.write(`  Fetching ${styleIds.length} style nodes...`);
    const chunks = [];
    for (let i = 0; i < styleIds.length; i += 50) chunks.push(styleIds.slice(i, i + 50));
    for (const chunk of chunks) {
      const res = await get(`/v1/files/${FILE_KEY}/nodes?ids=${chunk.join(",")}`);
      Object.assign(styleNodes, res.nodes || {});
    }
    console.log(" ✓");
  }

  let variables = {};
  let variableCollections = {};
  process.stdout.write("  Fetching variables...");
  try {
    const varsRes = await get(`/v1/files/${FILE_KEY}/variables/local`);
    variables = varsRes.meta?.variables || {};
    variableCollections = varsRes.meta?.variableCollections || {};
    console.log(` ✓ (${Object.keys(variables).length} variables)`);
  } catch (e) {
    console.log(" ⚠ Variables not available");
  }

  process.stdout.write("  Extracting tokens...");
  const tokens = extractStyles(file.styles || {}, styleNodes);
  console.log(" ✓");

  process.stdout.write("  Extracting variables...");
  const variableTokens = extractVariables(variables, variableCollections);
  console.log(" ✓");

  process.stdout.write("  Extracting components...");
  const components = extractComponents(file);
  console.log(` ✓ (${components.length} found)`);

  const meta = {
    fileKey: FILE_KEY,
    fileName: file.name,
    lastModified: file.lastModified,
    extractedAt: new Date().toISOString(),
  };

  fs.writeFileSync("tokens.json", JSON.stringify({ ...tokens, variables: variableTokens }, null, 2));
  fs.writeFileSync("components.json", JSON.stringify({ meta, components }, null, 2));
  fs.writeFileSync("summary.md", generateSummary(file, tokens, variableTokens, components));

  console.log(`
✅ Done! Output files created:

   tokens.json     → ${Object.keys(tokens.colors).length} colors, ${Object.keys(tokens.typography).length} text styles
   components.json → ${components.length} components
   summary.md      → paste this into the story generator

➡️  Next step: open 3-generate-stories/index.html to generate your Storybook stories
  `);
}

main().catch((err) => {
  console.error("\n❌ Error:", err.message);
  console.error("   Check your token and file key and try again.");
  process.exit(1);
});
