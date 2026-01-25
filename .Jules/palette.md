## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-24 - Loading State Patterns

**Learning:** Simply changing button text to "..." is poor UX and accessibility. It fails to convey "processing" semantically and can be confusing visually.
**Action:** Use a CSS spinner with `aria-label="Submitting..."` to preserve the button's shape and provide clear, accessible feedback during async operations.
