## 2025-05-14 - Mobile UX Foundation
**Learning:** Destructive actions in the mobile app, such as 'Clear All', must trigger a confirmation Alert to prevent accidental data loss.
**Action:** Always wrap destructive state resets in an `Alert.alert` with a confirmation step.

**Learning:** Asynchronous action buttons in the mobile app should implement a loading state (e.g., 'isSaving') and use the standard 'ActivityIndicator' component to provide visual feedback and prevent duplicate submissions.
**Action:** Use an `isSaving` state to disable buttons and show an `ActivityIndicator` during async operations.

**Learning:** ScrollView wrappers containing interactive forms in the mobile app should use 'keyboardShouldPersistTaps="handled"' to ensure button taps are registered while the keyboard is visible.
**Action:** Apply `keyboardShouldPersistTaps="handled"` to all `ScrollView` components that wrap forms.

**Learning:** React Native components in this repository should use 'accessibilityLabel', 'accessibilityHint', and 'accessibilityRole' for accessibility compliance.
**Action:** Ensure all interactive elements and inputs have appropriate accessibility properties.
