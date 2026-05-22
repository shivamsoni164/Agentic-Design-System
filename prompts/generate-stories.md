# Prompt: Generate Storybook Stories

Use this prompt with Cursor AI, Claude, ChatGPT, or Gemini to generate Storybook story files from your design system summary.

---

## The Prompt

Copy everything below the line and paste it into your AI tool. Then add your `summary.md` content at the end.

---

You are an expert React and Storybook developer. I have extracted my Figma design system into a summary file. Please generate Storybook story files from it.

**Requirements for each story file:**
- Valid `.jsx` file with a named component and a default export
- Use React with inline styles only — no CSS files, no Tailwind, no external libraries
- Extract the exact color values, font sizes, and font families from the summary
- Include at least 3 named stories per component showing different states or variants
- Include a story called `AllVariants` or `AllStates` that shows everything at once
- Add a JSDoc comment at the top explaining when to use the component
- Make components interactive where appropriate (buttons respond to clicks, toggles toggle, inputs are editable)
- Use `useState` for any interactive state
- Every file must start with: `import React, { useState } from 'react';`

**Default export format:**
```js
export default {
  title: 'Components/ComponentName',
  component: ComponentName,
  argTypes: {
    // list key props with their control types
  },
};
```

**Generate stories for the most important components** — focus on components commonly used in UIs like buttons, inputs, modals, alerts, navigation, and forms.

Generate one file at a time. For each file, show the filename first, then the full code.

Here is my design system summary:

[PASTE YOUR summary.md CONTENT HERE]

---

## Tips for better results

- Ask for one component at a time for cleaner output
- If a component has many variants, describe which ones matter most
- Mention your primary brand color if you want it highlighted in the stories
- After generating, ask: "Now generate the story for [next component]"
