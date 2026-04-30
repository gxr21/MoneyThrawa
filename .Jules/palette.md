## 2025-05-15 - Destructive Action Protection
**Learning:** Destructive actions in the mobile app, such as 'Clear All' in AddRecordScreen.js, can lead to accidental data loss if not protected by a confirmation dialog.
**Action:** Implement `Alert.alert` for any buttons performing destructive or irreversible actions.

## 2025-05-15 - React Native Accessibility
**Learning:** Standard web ARIA attributes are not applicable in React Native; instead, use `accessibilityLabel`, `accessibilityHint`, and `accessibilityRole`.
**Action:** Ensure all interactive elements have appropriate accessibility properties for screen readers.
