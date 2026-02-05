## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Accessible Loading States

**Learning:** Visual loading indicators (spinners) must be accompanied by semantic updates. Simply showing a spinner is insufficient for screen readers; the button's `aria-label` must change to "Submitting..." to communicate the state change, and focus must be managed when the action completes.
**Action:** Always pair visual state changes (like spinners) with ARIA attribute updates and ensure focus is programmatically moved to the resulting content (e.g., success message).
