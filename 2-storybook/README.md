# Step 2 — Storybook Setup

This is the Storybook scaffold for your design system. It is empty by default — you fill it with stories generated from your Figma extraction.

---

## Setup

```bash
# Make sure you are inside this folder
cd 2-storybook

# Install dependencies
npm install

# Start Storybook
npm run storybook
```

Opens at **http://localhost:6006**

---

## Adding your stories

1. Generate story files using `../3-generate-stories/index.html`
2. Copy the generated `.stories.jsx` files into `src/stories/`
3. Storybook will automatically pick them up — no restart needed

---

## Folder structure

```
2-storybook/
├── .storybook/
│   ├── main.js       ← Storybook config (do not edit)
│   └── preview.jsx   ← Global styles and decorators
├── src/
│   └── stories/
│       └── README.md ← Put your generated stories here
└── package.json
```

---

## Troubleshooting

| Error | Fix |
|---|---|
| `Couldn't find any stories` | Make sure stories are in `src/stories/` not just `stories/` |
| `NoMetaError: missing default export` | Each story file needs `export default { title: 'Components/Name', component: ... }` |
| `npm install` fails with ENOENT | Make sure you are inside `2-storybook/`, not the root folder |
| `.storybook folder not found` | On Mac, press Cmd+Shift+. to show hidden files and folders |
| Port 6006 in use | Run `npm run storybook -- --port 6007` |

---

## Stop Storybook

Press `Ctrl + C` in the terminal.

---

## Next step

With Storybook running, go to `../prompts/build-ui.md` and use the prompt with Cursor AI or Claude to start building UI with your design system.
