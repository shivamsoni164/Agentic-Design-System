# Step 1 — Extract Your Design System

This script reads your Figma file via the REST API and outputs three files that describe your design system in a format AI agents can read.

---

## What you need

- Node.js installed (`node -v` to check)
- A Figma account
- A Figma file with a design system

---

## Get your Figma access token

1. Go to **figma.com** and log in
2. Click your profile picture (top left) → **Settings**
3. Scroll to **Personal access tokens**
4. Click **Generate new token** → name it anything → click **Generate token**
5. **Copy it immediately** — you can only see it once

---

## Get your file key

Your file key is in the Figma URL:

```
https://www.figma.com/design/THIS-IS-YOUR-FILE-KEY/Your-File-Name
```

---

## Run the script

```bash
node extract.js --token=YOUR_TOKEN --file=YOUR_FILE_KEY
```

---

## Output files

| File | What it contains |
|---|---|
| `tokens.json` | All colors, typography, spacing |
| `components.json` | Every component with variant properties |
| `summary.md` | Human-readable overview — paste this into the story generator |

---

## Troubleshooting

| Error | Fix |
|---|---|
| `Figma API error: invalid token` | Token expired — create a new one in Figma Settings |
| `Figma API error: file not found` | Wrong file key — copy it again from the URL |
| `node: command not found` | Install Node.js from nodejs.org |
| `Host not i...` error | You are running the script from a restricted network environment — run it locally on your computer instead |

---

## Next step

Once you have `summary.md`, go to `../3-generate-stories/` to generate your Storybook stories.
