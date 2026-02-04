## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2026-02-04 - Focus Management

**Learning:** Programmatic focus via `.focus()` requires `tabindex="-1"` on non-interactive elements like `div`. Without it, focus remains on the body, causing accessibility issues for screen reader users after dynamic updates.
**Action:** Always verify that elements receiving programmatic focus have `tabindex="-1"` (or are natively focusable).
