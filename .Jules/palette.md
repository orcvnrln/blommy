## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Dynamic Content Focus Management

**Learning:** When revealing dynamic content (like a success message) after an async action, simply calling `.focus()` on a container (like a `div`) fails if it lacks `tabindex="-1"`. This leaves screen reader users stranded without context.
**Action:** Always add `tabindex="-1"` to non-interactive containers that need to receive programmatic focus, and verify with `document.activeElement` in tests.
