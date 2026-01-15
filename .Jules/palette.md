## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Async Submission Pattern

**Learning:** For async operations, visual loading states (spinner) must be paired with accessible state updates. Disabling the button prevents double-submission, while updating `aria-label` to "Submitting..." keeps screen reader users informed. Finally, managing focus to the success message (via `tabindex="-1"`) ensures the user is aware of the completion.
**Action:** Use this pattern for all future form submissions in this project.
