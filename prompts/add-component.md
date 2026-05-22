# Prompt: Add a New Component

Use this prompt when you want to add a component from your design system to Storybook that is not yet there.

---

## What you need

- Your `summary.md` (from the extraction step)
- Storybook running at http://localhost:6006
- The name of the component you want to add

---

## The Prompt

---

I have a Storybook design system running at http://localhost:6006.

I want to add a new component called **[COMPONENT NAME]**.

Here is what the summary says about this component:

[PASTE THE RELEVANT SECTION FROM YOUR summary.md — just the component entry, not the whole file]

Please generate a Storybook story file for this component. Requirements:
- File name: `[ComponentName].stories.jsx`
- Use React with inline styles only
- Use the exact colors and typography from the summary
- Include all the variants listed
- Include an AllVariants story showing everything at once
- Make it interactive if appropriate

After generating, I will save it to `2-storybook/src/stories/[ComponentName].stories.jsx`

---

## After generating

1. Copy the generated code
2. Create a new file in `2-storybook/src/stories/` with the suggested filename
3. Paste the code and save
4. Storybook will automatically detect the new file — no restart needed
5. Check http://localhost:6006 to see your new component
