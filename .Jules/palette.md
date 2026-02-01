## 2025-05-23 - Initial Setup

**Learning:** UX starts with a solid foundation. An empty repository has zero UX. Scaffolding the project with semantic HTML, accessibility defaults (focus-visible, aria-labels), and proper tooling sets the stage for all future micro-interactions.
**Action:** Always verify the project state before assuming improvements can be made. When starting from scratch, build accessibility in from the first line of code.

## 2025-05-23 - Dynamic Content Focus Management
**Learning:** div elements are not focusable by default. When revealing dynamic content (like a success message), tabindex="-1" is required on the container to allow programmatic focus so screen readers announce it immediately.
**Action:** Always add tabindex="-1" to non-interactive containers that need focus management.
