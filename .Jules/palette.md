## 2024-05-22 - Focus Management for Dynamic Content
**Learning:** `div` elements require `tabindex="-1"` to receive programmatic focus. This is critical for directing screen reader attention to dynamic updates like success messages.
**Action:** Ensure container elements for dynamic content have `tabindex="-1"` before calling `.focus()`.
