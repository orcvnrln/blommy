## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2026-01-24 - Loading States and Focus Management

**Learning:** Loading states are more than visual polish; they are essential for screen reader users to understand "processing" status. Updating `aria-label` to "Submitting..." alongside the spinner provides context that a visual-only change misses. Also, programmatic focus requires `tabindex="-1"` on non-interactive elements like success messages.
**Action:** Always couple visual loading indicators with accessible text updates and verify focus management for dynamic content updates.
