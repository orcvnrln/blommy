## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Accessible Loading States
**Learning:** When replacing button content (like text or an icon) with a loading spinner, the visual context is lost. Screen reader users need to know *what* is happening.
**Action:** Always update the `aria-label` to "Submitting..." (or similar) when the loading state is active, so the user knows the button is processing their request.
