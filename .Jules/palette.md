## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-24 - Focus Management in Single Page Interactions
**Learning:** When hiding a form and showing a success message, programmatically setting focus is essential to prevent focus loss. However, `element.focus()` only works on non-interactive elements if they have `tabindex="-1"`.
**Action:** Always add `tabindex="-1"` to container elements (like success messages or modals) that receive programmatic focus.
