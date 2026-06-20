## 2026-06-20 - Destructive actions and Async Feedback
**Learning:** Destructive actions like "Clear All" in a mobile environment must be gated by a confirmation Alert to prevent data loss. Asynchronous action buttons should use loading indicators (ActivityIndicator) and disable themselves (using state and opacity) to prevent duplicate submissions and provide immediate feedback.
**Action:** Always wrap destructive operations in an Alert and implement `isSaving` states for async buttons with visual feedback.
