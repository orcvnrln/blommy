## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Async State Accessibility

**Learning:** Visual loading states (spinners) are insufficient for screen readers. Using `aria-busy` or updating `aria-label` to "Submitting..." is crucial. Furthermore, success messages must receive focus (`tabindex="-1"`) to ensure users are aware of the completion.
**Action:** Always pair visual spinners with ARIA updates and manage focus on completion.
