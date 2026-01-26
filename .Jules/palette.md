## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Programmatic Focus & Tabindex
**Learning:** Programmatic focus (e.g., `element.focus()`) on non-interactive elements like `div`s (used for success messages) SILENTLY FAILS if `tabindex="-1"` is missing. This leaves screen reader users stranded.
**Action:** Always add `tabindex="-1"` to any container that needs to receive focus via JavaScript, even if it's not meant to be in the natural tab order.
