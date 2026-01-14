## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Loading States & Focus Management
**Learning:** Replacing button text with symbols like "..." destroys context for screen readers. Using `aria-label="Submitting..."` while showing a visual spinner maintains accessibility. Also, programmatically moving focus to a success message requires `tabindex="-1"` on the container.
**Action:** When implementing loading states, always update the ARIA label and preserve the button's dimensions if possible. Ensure non-interactive elements receiving focus have `tabindex="-1"`.
