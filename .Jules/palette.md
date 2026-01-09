## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Focus Management & Micro-interactions

**Learning:** Visual changes (like hiding a form and showing a message) are invisible to screen readers without focus management. Simply changing `display: none` leaves focus lost in the document body.
**Action:** When dynamically revealing content, apply `tabindex="-1"` and programmatically set focus to the new container. Combine this with micro-animations (spinners) to bridge the gap between action and result, satisfying both visual and assistive feedback loops.
