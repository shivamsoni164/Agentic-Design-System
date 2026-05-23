/**
 * Agentic Design System — Setup Script
 *
 * This script builds your complete Storybook project automatically.
 * Run it from the root of the repo after extracting your design system.
 *
 * Usage:
 *   node setup.js
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// ─── Colours for terminal output ─────────────────────────────────────────────
const green  = (t) => `\x1b[32m${t}\x1b[0m`;
const teal   = (t) => `\x1b[36m${t}\x1b[0m`;
const yellow = (t) => `\x1b[33m${t}\x1b[0m`;
const red    = (t) => `\x1b[31m${t}\x1b[0m`;
const bold   = (t) => `\x1b[1m${t}\x1b[0m`;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function step(num, msg) {
  console.log(`\n${teal(`[${num}]`)} ${bold(msg)}`);
}

function done(msg) {
  console.log(`    ${green("✓")} ${msg}`);
}

function warn(msg) {
  console.log(`    ${yellow("⚠")} ${msg}`);
}

function makeDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, content, "utf8");
}

// ─── File contents ────────────────────────────────────────────────────────────

const PACKAGE_JSON = `{
  "name": "agentic-design-system-storybook",
  "version": "1.0.0",
  "description": "Storybook for your agentic design system — generated from Figma",
  "scripts": {
    "storybook": "storybook dev -p 6006 --config-dir storybook-config",
    "build-storybook": "storybook build --config-dir storybook-config",
    "validate": "node validate-stories.js"
  },
  "devDependencies": {
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/react": "^8.0.0",
    "@storybook/react-vite": "^8.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "storybook": "^8.0.0",
    "vite": "^5.0.0"
  }
}`;

const STORYBOOK_MAIN = `const config = {
  stories: ['../src/stories/**/*.stories.jsx'],
  addons: ['@storybook/addon-essentials'],
  framework: { name: '@storybook/react-vite', options: {} },
};
export default config;`;

const STORYBOOK_PREVIEW = `import React from 'react';

export const parameters = {
  backgrounds: {
    default: 'light',
    values: [
      { name: 'light', value: '#ffffff' },
      { name: 'surface', value: '#f5f5f5' },
      { name: 'dark', value: '#1f1f1f' },
    ],
  },
  layout: 'centered',
};

export const decorators = [
  (Story) => (
    <>
      <style>{\`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 14px;
          -webkit-font-smoothing: antialiased;
        }
      \`}</style>
      <div style={{ padding: '32px' }}>
        <Story />
      </div>
    </>
  ),
];`;

const STORIES_README = `# Stories folder

Put your generated story files here.

Each file should be named: ComponentName.stories.jsx

## How to generate stories

1. Open your summary.md (in ../1-extract/ after running extract.js)
2. Copy the full contents
3. Open the prompt from ../prompts/generate-stories.md
4. Paste the prompt + your summary into Claude, ChatGPT, or Gemini
5. Save each generated file here

## Validate before running

After adding stories, run the validator to catch any errors:

  cd ..  (go back to 2-storybook folder)
  npm run validate

Then start Storybook:

  npm run storybook
`;

const VALIDATE_SCRIPT = `/**
 * Story Validator
 * Checks all story files for common errors before running Storybook.
 * Run: npm run validate
 */

const fs = require('fs');
const path = require('path');

const storiesDir = path.join(__dirname, 'src', 'stories');
const files = fs.readdirSync(storiesDir).filter(f => f.endsWith('.stories.jsx'));

if (files.length === 0) {
  console.log('\\n⚠  No story files found in src/stories/');
  console.log('   Add your generated .stories.jsx files first.\\n');
  process.exit(0);
}

console.log(\`\\n🔍 Validating \${files.length} story file(s)...\\n\`);

let hasErrors = false;

files.forEach(file => {
  const filePath = path.join(storiesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const errors = [];

  // Check 1: Has default export
  if (!content.includes('export default')) {
    errors.push('Missing export default { title, component }');
  }

  // Check 2: Has title in default export
  if (!content.includes('title:')) {
    errors.push('Default export missing title field');
  }

  // Check 3: Imports React
  if (!content.includes("import React")) {
    errors.push('Missing: import React from react');
  }

  // Check 4: No unclosed brackets (basic check)
  const opens  = (content.match(/{/g) || []).length;
  const closes = (content.match(/}/g) || []).length;
  if (Math.abs(opens - closes) > 2) {
    errors.push(\`Possible unclosed brackets: \${opens} opening { vs \${closes} closing }\`);
  }

  // Check 5: No obvious syntax issues
  const badPatterns = [
    { pattern: /export default {[^}]*$/, msg: 'Default export may not be closed properly' },
  ];
  badPatterns.forEach(({ pattern, msg }) => {
    if (pattern.test(content)) errors.push(msg);
  });

  if (errors.length > 0) {
    console.log(\`  ❌ \${file}\`);
    errors.forEach(e => console.log(\`     → \${e}\`));
    hasErrors = true;
  } else {
    console.log(\`  ✓  \${file}\`);
  }
});

if (hasErrors) {
  console.log(\`
⚠  Some files have issues. Fix them before running Storybook.
   Open the file in Cursor, ask Cursor AI to fix the error, then run npm run validate again.
\`);
  process.exit(1);
} else {
  console.log(\`
✅ All story files look good!

➡  Run Storybook now:
   npm run storybook
\`);
}`;

const GITKEEP = "";

// ─── Main ─────────────────────────────────────────────────────────────────────

console.log(`
${bold("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")}
${bold("  Agentic Design System — Setup")}
${bold("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")}
`);

// Check we're in the right place
if (!fs.existsSync(path.join(__dirname, "1-extract"))) {
  console.log(red(`
❌  Wrong folder!

   Run this script from the root of the repo, not from inside a subfolder.

   cd ..
   node setup.js
`));
  process.exit(1);
}

// Check extract has been run
const summaryExists = fs.existsSync(path.join(__dirname, "1-extract", "summary.md"));
if (!summaryExists) {
  console.log(yellow(`
⚠  No summary.md found.

   Run the extraction script first:
   cd 1-extract
   node extract.js --token="YOUR_TOKEN" --file="YOUR_FILE_KEY"
   cd ..
   node setup.js
`));
  process.exit(1);
}

// ── Step 1: Create folder structure ──────────────────────────────────────────
step(1, "Creating folder structure...");

makeDir("2-storybook");
makeDir("2-storybook/storybook-config");
makeDir("2-storybook/src");
makeDir("2-storybook/src/stories");

done("2-storybook/ created");
done("2-storybook/storybook-config/ created (visible config — no hidden folders)");
done("2-storybook/src/stories/ created");

// ── Step 2: Write config files ────────────────────────────────────────────────
step(2, "Writing Storybook config files...");

writeFile("2-storybook/package.json",                    PACKAGE_JSON);
writeFile("2-storybook/storybook-config/main.js",        STORYBOOK_MAIN);
writeFile("2-storybook/storybook-config/preview.jsx",    STORYBOOK_PREVIEW);
writeFile("2-storybook/src/stories/README.md",           STORIES_README);
writeFile("2-storybook/validate-stories.js",             VALIDATE_SCRIPT);

done("package.json written");
done("storybook-config/main.js written");
done("storybook-config/preview.jsx written");
done("validate-stories.js written (checks your stories for errors)");

// ── Step 3: npm install ───────────────────────────────────────────────────────
step(3, "Installing Storybook packages (this takes about 30 seconds)...");

try {
  execSync("npm install", {
    cwd: path.join(__dirname, "2-storybook"),
    stdio: "inherit",
  });
  done("Packages installed");
} catch (e) {
  console.log(red("❌  npm install failed. Check your internet connection and try again."));
  process.exit(1);
}

// ── Done ──────────────────────────────────────────────────────────────────────
console.log(`
${bold("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")}
${green("✅  Setup complete!")}
${bold("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")}

${bold("Next steps:")}

  ${teal("1.")} Generate your story files:
     Open ${bold("prompts/generate-stories.md")}
     Paste the prompt + your ${bold("1-extract/summary.md")} into Claude or ChatGPT
     Save each generated file into ${bold("2-storybook/src/stories/")}

  ${teal("2.")} Validate your stories (catches errors before running):
     cd 2-storybook
     npm run validate

  ${teal("3.")} Start Storybook:
     npm run storybook

     Opens at ${bold("http://localhost:6006")}

${bold("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")}
`);
