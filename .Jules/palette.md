## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Focus Management and Feedback
**Learning:** Dynamic content updates (like success messages) are invisible to screen readers without proper focus management. Simple `display: block` is insufficient.
**Action:** Always pair visibility changes with `tabindex="-1"` and programmatic `.focus()` to ensure all users perceive the status update immediately.
