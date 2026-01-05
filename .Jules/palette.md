## 2025-05-23 - Focus Management in Single Page Interactions

**Learning:** When replacing content dynamically (like showing a success message after form submission), simply updating the DOM isn't enough. Screen reader users need focus to be moved to the new content to understand what happened.
**Action:** Always add `tabindex="-1"` to non-interactive containers that receive focus programmatically, and call `.focus()` on them immediately after the transition. This ensures the user's context is preserved and the success state is announced.
