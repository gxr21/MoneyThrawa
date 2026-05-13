## 2025-05-14 - Destructive Action Confirmation
**Learning:** Destructive actions in the mobile app, such as 'Clear All' in AddRecordScreen.js, must trigger a confirmation Alert to prevent accidental data loss.
**Action:** Always wrap destructive state resets in an Alert.alert with a confirmation step.

## 2025-05-14 - Async State Accessibility
**Learning:** Using 'accessibilityState={{ busy: isSaving }}' on interactive elements provides necessary context to screen readers during asynchronous processes in the React Native application.
**Action:** Include accessibilityState for any component that has a loading or busy state.
