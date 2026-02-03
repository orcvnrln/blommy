## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Micro-interactions for Loading States
**Learning:** Replacing an icon with a spinner is visually delightful, but preserving the accessible name (or updating it to "Loading...") is critical. Also, ensuring focus moves to the success message requires `tabindex="-1"`.
**Action:** Always pair visual loading state changes with semantic updates (`aria-label`, `disabled`) and ensure dynamic content containers are programmatically focusable.
