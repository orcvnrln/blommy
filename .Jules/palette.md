## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Micro-Interactions & Focus Management

**Learning:** Delight (animations) and Accessibility (focus management) must go hand-in-hand. Replacing text with a spinner is visually pleasing, but without `aria-label` updates, screen readers lose context. Similarly, revealing a success message is great, but without `tabindex="-1"` and programmatic focus, users relying on assistive technology might miss the update entirely.
**Action:** Always pair visual state changes (like loading spinners) with ARIA updates. Always pair dynamic content injection (like success messages) with focus management.
