## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Focus Management

**Learning:** When programmatically moving focus to a non-interactive element (like a success message `div`), `tabindex="-1"` is strictly required. Without it, `element.focus()` is ignored by the browser, leaving screen reader users lost after a state change.
**Action:** Always add `tabindex="-1"` to container elements that receive programmatic focus.
