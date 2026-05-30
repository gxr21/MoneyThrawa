## 2025-05-14 - AddRecordScreen UX Polish
**Learning:** Destructive actions (like clearing a form) should always have a confirmation dialog to prevent accidental data loss. Asynchronous buttons need loading states (ActivityIndicator) and concurrency guards (isSaving) to prevent duplicate submissions and provide visual feedback. Proper use of accessibilityState={{ busy: isSaving }} ensures screen readers are aware of the ongoing process.
**Action:** Apply loading states with guards and confirmation dialogs for destructive actions across all form-heavy screens.
