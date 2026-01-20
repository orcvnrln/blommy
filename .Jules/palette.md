## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-24 - Async Focus Management
**Learning:** Programmatically focusing a success message container (div) fails silently without `tabindex="-1"`. This leaves screen reader users stranded after a form submission.
**Action:** Always add `tabindex="-1"` dynamically or statically to any non-interactive element that needs to receive focus via JavaScript.
