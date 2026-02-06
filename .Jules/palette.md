## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2026-02-06 - Async Submission Pattern
**Learning:** For vanilla JS static sites, accessible async forms require manual orchestration: injecting a visual spinner, updating `aria-label` to "Submitting...", and managing focus (adding `tabindex="-1"`) on success messages.
**Action:** Reuse the `spinner` CSS class and this specific JS state management pattern for all future form submissions in this project.
