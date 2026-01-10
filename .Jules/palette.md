## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Async Loading States

**Learning:** Replacing text with a spinner is visually pleasing but can strip context for screen readers if not handled carefully.
**Action:** When replacing button content with a spinner, always ensure the button's `aria-label` is updated (e.g., to "Submitting...") so non-visual users know what is happening. Also, ensure the success message receives focus by managing `tabindex`.
