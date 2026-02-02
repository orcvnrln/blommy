## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Accessible Loading States

**Learning:** Simply changing button text to "..." destroys semantic meaning for screen readers. A proper loading state must preserve context via `aria-label` (e.g., "Submitting...") while replacing content with a visual spinner. Additionally, programmatically focusing a success message requires the container to have `tabindex="-1"`.
**Action:** Always pair visual loading spinners with `aria-label` updates and ensure dynamic content containers are made focusable.
