## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Dynamic UI Accessibility

**Learning:** When updating UI content dynamically (like showing a success message), visual appearance is not enough. Screen readers will not announce the new content unless focus is moved to it. Non-interactive elements (like `div`) are not focusable by default.
**Action:** Always add `tabindex="-1"` to the container of dynamic content and programmatically call `.focus()` to ensure screen reader users are aware of the state change.
