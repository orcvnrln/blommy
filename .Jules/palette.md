## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Focus Management

**Learning:** When programmatically setting focus to non-interactive elements (like a `div` or `h2` for status updates), `tabindex="-1"` is required for `element.focus()` to work. Without it, screen readers may not announce the update immediately.
**Action:** Always add `tabindex="-1"` to containers that need to receive programmatic focus.
