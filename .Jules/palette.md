## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Focus Management on Dynamic Updates

**Learning:** Programmatic focus (e.g., `element.focus()`) on non-interactive elements like `<div>` or `<span>` (used for success messages) fails silently unless the element has `tabindex="-1"`.
**Action:** Always add `tabindex="-1"` to any container that needs to receive focus programmatically after a state change.
