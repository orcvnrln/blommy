## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Accessible Loading States

**Learning:** Visual loading states (like "...") are insufficient for screen readers. A robust pattern involves: 1) Disabling the button, 2) Replacing content with a spinner, 3) Updating `aria-label` to "Submitting...", and 4) Using `tabindex="-1"` to manage focus on dynamic success messages.
**Action:** Always bundle visual feedback with ARIA state updates for async operations.
