## 2026-04-29 - [AddRecordScreen Enhancements]
**Learning:** Destructive actions like 'Clear All' in form-heavy screens must trigger a confirmation Alert to prevent accidental data loss. Standardizing accessibility attributes (label, hint, role) and live regions for dynamic results ensures a consistent experience for screen reader users.
**Action:** Always implement confirmation dialogs for data-clearing actions and use accessibilityLiveRegion for asynchronous feedback containers.
