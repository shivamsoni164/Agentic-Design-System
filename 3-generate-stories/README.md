# Step 3 — Generate Stories

This web app reads your `summary.md` and generates Storybook story files for each component using the Claude API.

---

## How to use

1. Open `index.html` in your browser (just double-click the file)
2. Enter your Anthropic API key — get one free at [console.anthropic.com](https://console.anthropic.com)
3. Paste your `summary.md` content
4. Optionally list specific components (e.g. `Button, Input, Modal`)
5. Click **Generate Stories**
6. Download or copy each generated file into `../2-storybook/src/stories/`

---

## No API key? Use these free alternatives

### Option A — Cursor AI (recommended, completely free)
1. Open your `summary.md` in Cursor
2. Open Cursor AI chat: `Cmd + L` (Mac) or `Ctrl + L` (Windows)
3. Paste the prompt from `../prompts/generate-stories.md`
4. Ask for one component at a time for best results
5. Save each file into `../2-storybook/src/stories/`

### Option B — Claude.ai free plan
1. Go to [claude.ai](https://claude.ai)
2. Paste the prompt from `../prompts/generate-stories.md`
3. Add your `summary.md` content at the end

### Option C — ChatGPT or Gemini
Same approach — copy the prompt, paste your summary, generate.

---

## Cost with the API

The Claude API charges per token (amount of text processed). Generating stories for a typical design system costs:

| Design system size | Approximate cost |
|---|---|
| Small (10–20 components) | ~$0.01–0.03 |
| Medium (50–100 components) | ~$0.05–0.15 |
| Large (200+ components) | ~$0.20–0.50 |

For a workshop of 20 participants, total cost is under $5.
