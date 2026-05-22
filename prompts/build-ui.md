# Prompt: Build UI with Your Design System

Use this prompt with Cursor AI (free) or Claude Code to generate UI pages using your design system components.

---

## Before you start

Make sure Storybook is running:
```bash
cd 2-storybook
npm run storybook
```

It should be live at **http://localhost:6006**

---

## Starter Prompt

Replace the placeholders and paste into Cursor AI chat or Claude Code:

---

I have a design system running at http://localhost:6006. 

Using the components from this design system, build me a **[PAGE NAME]** with:
- [describe element 1]
- [describe element 2]
- [describe element 3]

Use the exact colors, fonts, and component styles shown in Storybook. Do not use any external UI libraries — build everything using the components already defined in the design system.

---

## Example Prompts

**Settings page:**
> I have a design system at http://localhost:6006. Build a user settings page with a header, name and email inputs, a notification toggle, a theme toggle, and a primary Save button that shows a success message when clicked.

**Dashboard:**
> I have a design system at http://localhost:6006. Build a simple dashboard with a header showing a user avatar and name, three stat cards, and a data table with status tags showing different states.

**Login page:**
> I have a design system at http://localhost:6006. Build a login page with an email input, password input, a primary login button, and a link to sign up. Show a loading state when the button is clicked.

**Profile card:**
> I have a design system at http://localhost:6006. Build a user profile card component with an avatar, name, job title, a status tag, and two buttons — Edit (primary) and Message (ghost).

---

## Tips for better results

- **Name the components** — say "use the Primary button variant" instead of "add a button"
- **Reference Storybook** — say "as shown at http://localhost:6006" so the AI knows where to look
- **Be specific about states** — say "show a success message after saving" 
- **Describe layout** — say "two-column layout" or "centered card" so the AI understands the structure
- **Iterate** — after the first generation, ask "now add a loading state to the save button"
