## 2026-06-12 - Loading states and accessibility in primary actions
**Learning:** Using 'accessibilityState={{ busy: isSaving }}' combined with a visual 'ActivityIndicator' provides a much clearer experience for screen reader users and visual users alike during asynchronous operations.
**Action:** Always pair visual loading indicators with 'accessibilityState' and 'disabled' properties to prevent duplicate submissions and provide full context to all users.
