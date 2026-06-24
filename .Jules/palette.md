## 2026-06-24 - Enhanced Form UX and Accessibility in AddRecordScreen
**Learning:** Destructive actions in the mobile app, such as 'Clear All' in AddRecordScreen.js, must trigger a confirmation Alert to prevent accidental data loss. Primary action buttons performing async operations should implement a loading state (using ActivityIndicator) and be disabled to prevent duplicate submissions and provide visual feedback.
**Action:** Always wrap destructive actions in confirmation dialogs and implement 'isSaving' states for all asynchronous form submissions in React Native screens.
