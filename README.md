# Agentic Design System

Turn any Figma design system into an AI-powered component library — no coding experience required.

**What you will build:** A Storybook where AI agents (like Claude Code or Cursor AI) can read your design system and automatically generate on-brand UI from plain English descriptions.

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

## Quick Start

```bash
# 1. Clone this repo
git clone https://github.com/YOUR_USERNAME/agentic-design-system
cd agentic-design-system

# 2. Extract your design system from Figma
cd 1-extract
node extract.js --token=YOUR_FIGMA_TOKEN --file=YOUR_FILE_KEY

# 3. Generate Storybook stories from your extraction
# Paste summary.md into the web app at 3-generate-stories/index.html

# 4. Set up and run Storybook
cd ../2-storybook
npm install
npm run storybook
```

Opens at **http://localhost:6006**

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
Copy and save it — you will need it in Step 3.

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

The extraction script reads your Figma file and outputs three files:

| Output file | What it contains |
|---|---|
| `tokens.json` | All colors, typography, spacing |
| `components.json` | Every component with variant properties |
| `summary.md` | Human-readable overview — this is what AI reads |

**Run the extraction:**

```bash
cd 1-extract
node extract.js --token=YOUR_TOKEN --file=YOUR_FILE_KEY
```

**Example:**
```bash
node extract.js --token=figd_aBcDeFgH... --file=sEODkcKms07kYnLEycwnoz
```

**Success looks like:**
```
✅ Done!
   tokens.json     → 42 colors, 8 text styles
   components.json → 24 components
   summary.md      → human-readable overview
```

> See `1-extract/README.md` for troubleshooting.

---

### Step 4 — Generate your Storybook stories

Stories are the files that tell Storybook how to display each component. You generate them from your `summary.md` using AI.

**Option A — Use the web app (easiest)**
1. Open `3-generate-stories/index.html` in your browser
2. Paste your `summary.md` content
3. Enter your Anthropic API key (get one free at [console.anthropic.com](https://console.anthropic.com))
4. Click **Generate Stories**
5. Download the generated files into `2-storybook/src/stories/`

**Option B — Use Cursor AI (free, no API key needed)**
1. Open `summary.md` in Cursor
2. Open Cursor AI chat (Cmd/Ctrl + L)
3. Paste the prompt from `prompts/generate-stories.md`
4. Save each generated file into `2-storybook/src/stories/`

**Option C — Use Claude, ChatGPT or Gemini**
1. Open the prompt from `prompts/generate-stories.md`
2. Paste your `summary.md` content after the prompt
3. Copy each generated story file into `2-storybook/src/stories/`

> See `3-generate-stories/README.md` for detailed instructions.

---

### Step 5 — Set up Storybook

```bash
cd 2-storybook
npm install
```

You will see: `added X packages` — that means it worked.

**Your folder structure should look like this:**
```
2-storybook/
├── .storybook/
│   ├── main.js
│   └── preview.jsx
├── src/
│   └── stories/
│       ├── Button.stories.jsx      ← generated in Step 4
│       ├── Input.stories.jsx
│       └── (your other stories)
├── package.json
└── README.md
```

---

### Step 6 — Run Storybook

```bash
npm run storybook
```

Opens at **http://localhost:6006**

You will see all your components listed on the left. Click any component to see it rendered with all its states and variants.

**To stop Storybook:** Press `Ctrl + C` in the terminal.

> See `2-storybook/README.md` for troubleshooting.

---

### Step 7 — Build UI with AI

Now the fun part. With Storybook running, use AI to generate UI from plain English.

**Using Cursor AI (free):**

Open Cursor AI chat and use the prompt from `prompts/build-ui.md`. For example:

> I have a design system running at http://localhost:6006. Using the components from this design system, build me a user settings page with a name input, email input, notification toggle, and a save button.

**Using Claude Code (advanced):**
See `prompts/build-ui.md` for setup instructions.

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

## Troubleshooting

| Error | Fix |
|---|---|
| `node: command not found` | Install Node.js from nodejs.org |
| `ENOENT: package.json not found` | Run `cd 2-storybook` first, then `npm install` |
| `NoMetaError: missing default export` | Your story file is missing `export default { title: ... }` |
| `Couldn't find any stories` | Make sure stories are in `src/stories/` not just `stories/` |
| Figma API error: invalid token | Token expired — create a new one in Figma Settings |
| Figma API error: file not found | Wrong file key — copy it again from the Figma URL |
| Port 6006 in use | Run `npm run storybook -- --port 6007` |

---

## Folder Structure

```
agentic-design-system/
├── README.md                    ← You are here
├── 1-extract/
│   ├── extract.js               ← Figma extraction script
│   └── README.md
├── 2-storybook/
│   ├── .storybook/
│   ├── src/stories/             ← Your generated stories go here
│   ├── package.json
│   └── README.md
├── 3-generate-stories/
│   ├── index.html               ← Web app to generate stories
│   └── README.md
├── prompts/
│   ├── generate-stories.md
│   ├── build-ui.md
│   └── add-component.md
└── docs/
    └── workshop-guide.docx
```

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
