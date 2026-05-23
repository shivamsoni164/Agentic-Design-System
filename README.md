# Agentic Design System

Turn any Figma design system into an AI-powered component library — no coding experience required.

**What you will build:** A Storybook where AI agents (like Cursor AI or Claude) can read your design system and automatically generate on-brand UI from plain English descriptions.

**Works with any Figma design system.** Bring your own file.

---

## What is an Agentic Design System?

A traditional design system lives in Figma. Designers use it, but developers have to manually translate it into code.

An **agentic design system** bridges that gap:

```
Your Figma file
      ↓
Design tokens + component specs (extracted automatically)
      ↓
Storybook (interactive, AI-readable component library)
      ↓
AI reads Storybook → generates on-brand UI from your description
```

---

## Prerequisites

Before you start, make sure you have these installed:

| Tool | How to get it | Cost |
|---|---|---|
| [Node.js](https://nodejs.org) (v18+) | Download LTS from nodejs.org | Free |
| [Cursor](https://cursor.sh) | Download from cursor.sh | Free |
| Figma account | Sign up at figma.com | Free |

**Check Node.js is installed:**
```bash
node -v
```
You should see something like `v18.0.0` or higher.

---

## Quick Start — 3 commands only

```bash
# 1. Clone this repo
git clone https://github.com/shivamsoni164/Agentic-Design-System
cd Agentic-Design-System

# 2. Extract your design system from Figma
cd 1-extract
node extract.js --token="YOUR_FIGMA_TOKEN" --file="YOUR_FILE_KEY"

# 3. Run setup — builds everything automatically
cd ..
node setup.js
```

That's it. Setup creates your Storybook, installs all packages, and tells you exactly what to do next.

---

## Step by Step Guide

### Step 1 — Get your Figma file ready

You need a Figma file with a design system. This can be:
- Your own company design system
- A client's design system
- A community file you have duplicated to your account

**How to duplicate a community file:**
1. Find a design system on [Figma Community](https://www.figma.com/community)
2. Click **Duplicate to your drafts**
3. Open your copy in Figma

**Find your file key:**

Your file key is in the Figma URL:
```
https://www.figma.com/design/THIS-IS-YOUR-FILE-KEY/Your-File-Name
```
Copy and save it — you will need it in Step 2.

---

### Step 2 — Get your Figma access token

A personal access token lets the extraction script read your Figma file. It is free and takes 1 minute.

1. Go to **figma.com** → click your profile picture (top left)
2. Click **Settings**
3. Scroll to **Personal access tokens**
4. Click **Generate new token**
5. Name it `design-agent`
6. Click **Generate token**
7. **Copy it immediately** — you can only see it once

> ⚠️ Never share your token publicly. It gives access to your Figma files. If you accidentally share it, delete it in Figma Settings and create a new one.

---

### Step 3 — Extract your design system

```bash
cd 1-extract
node extract.js --token="YOUR_TOKEN" --file="YOUR_FILE_KEY"
```

**Always wrap your token and file key in quotes** — this prevents hidden character errors.

The script outputs three files:

| Output file | What it contains |
|---|---|
| `tokens.json` | All colors, typography, spacing |
| `components.json` | Every component with variant properties |
| `summary.md` | Human-readable overview — this is what AI reads |

**Success looks like:**
```
✅ Done!
   tokens.json     → 42 colors, 8 text styles
   components.json → 24 components
   summary.md      → paste this into the story generator
```

> See `1-extract/README.md` for troubleshooting.

---

### Step 4 — Run setup

Go back to the root folder and run setup:

```bash
cd ..
node setup.js
```

This automatically:
- Creates the `2-storybook` folder with correct structure
- Writes all config files (no hidden folders)
- Installs all packages
- Adds a story validator to catch errors before running Storybook

---

### Step 5 — Generate your stories

Stories are the files that tell Storybook how to display each component. You generate them from your `summary.md` using any free AI.

1. Open `1-extract/summary.md` — copy all the contents
2. Open `prompts/generate-stories.md` — copy the prompt
3. Go to [claude.ai](https://claude.ai), ChatGPT, or Gemini (all free)
4. Paste the prompt first, then paste your `summary.md` content after it
5. The AI will generate story files one by one
6. Save each file into `2-storybook/src/stories/` with the filename the AI suggests

---

### Step 6 — Validate your stories

Before running Storybook, check your story files for errors:

```bash
cd 2-storybook
npm run validate
```

If it finds errors it will tell you exactly which file and what to fix. If all files pass:

```
✅ All story files look good!
```

---

### Step 7 — Run Storybook

```bash
npm run storybook
```

Opens at **http://localhost:6006**

You will see all your components listed on the left. Click any component to see it rendered with all its states and variants.

**To stop Storybook:** Press `Ctrl + C` in the terminal.

---

### Step 8 — Build UI with AI

Now the fun part. With Storybook running, use Cursor AI to generate UI from plain English.

1. Open Cursor AI chat: `Cmd + L` (Mac) or `Ctrl + L` (Windows)
2. Use the prompt from `prompts/build-ui.md`

Example:

> I have a design system running at http://localhost:6006. Using the components from this design system, build me a user settings page with a name input, email input, notification toggle, and a save button.

The AI reads your Storybook, learns your exact components, colors, and tokens, and generates code that matches your design system precisely.

---

## Prompts

Ready-to-use prompts are in the `prompts/` folder:

| File | Use it when |
|---|---|
| `generate-stories.md` | Generating Storybook stories from your summary.md |
| `build-ui.md` | Building a UI page using your components |
| `add-component.md` | Adding a new component to your Storybook |

---

## Folder Structure

```
agentic-design-system/
├── README.md                    ← You are here
├── setup.js                     ← Run this after extraction
├── 1-extract/
│   ├── extract.js               ← Figma extraction script
│   └── README.md
├── 2-storybook/                 ← Created automatically by setup.js
│   ├── storybook-config/        ← Storybook config (visible, not hidden)
│   │   ├── main.js
│   │   └── preview.jsx
│   ├── src/stories/             ← Your generated stories go here
│   ├── validate-stories.js      ← Checks stories for errors
│   └── package.json
├── prompts/
│   ├── generate-stories.md
│   ├── build-ui.md
│   └── add-component.md
├── LICENSE
└── .gitignore
```

---

## Troubleshooting

| Error | Fix |
|---|---|
| `node: command not found` | Install Node.js from nodejs.org |
| `Invalid character in header` | Wrap your token in quotes: `--token="YOUR_TOKEN"` |
| `No summary.md found` | Run the extraction script first: `cd 1-extract && node extract.js ...` |
| `Wrong folder` error from setup.js | Run `cd ..` first to go back to root, then `node setup.js` |
| `SyntaxError` in a story file | Run `npm run validate` — it will tell you which file has the error. Delete that file and regenerate it |
| `Couldn't find any stories` | Make sure stories are in `2-storybook/src/stories/` |
| Figma API error: invalid token | Token expired — create a new one in Figma Settings |
| Figma API error: file not found | Wrong file key — copy it again from the Figma URL |
| Port 6006 in use | Run `npm run storybook -- --port 6007` |

---

## Contributing

Found a bug or want to improve the guide? PRs are welcome.

1. Fork the repo
2. Create a branch: `git checkout -b fix/your-fix`
3. Make your changes
4. Open a pull request

---

## License

MIT — free to use, modify, and share.
