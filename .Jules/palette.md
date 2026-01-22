## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Focus Management on Dynamic Elements
**Learning:** Programmatic focus calls (`.focus()`) on non-interactive elements (like success messages) fail silently unless the element has `tabindex="-1"`. This breaks the flow for screen reader users who miss the confirmation.
**Action:** Always ensure dynamic status containers have `tabindex="-1"` if they are to receive focus.
