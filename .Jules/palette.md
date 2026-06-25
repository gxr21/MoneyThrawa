## 2026-06-25 - Confirmation for Destructive Actions
**Learning:** Destructive actions like 'Clear All' in forms should always trigger a confirmation dialog to prevent accidental data loss, especially in mobile interfaces where mis-taps are common. Using the 'destructive' style for the primary action button in the Alert provides a clear visual warning.
**Action:** Always wrap clear/delete functions in a confirmation Alert with a 'destructive' style button.

## 2026-06-25 - Async Button Feedback
**Learning:** Providing immediate visual feedback during asynchronous operations (like saving a record) using `ActivityIndicator` and disabling the button prevents duplicate submissions and informs the user that work is in progress.
**Action:** Implement `isSaving` state, use `ActivityIndicator` with `color="white"` for visibility on dark buttons, and set `accessibilityState={{ busy: isSaving }}`.

## 2026-06-25 - Keyboard Handling in ScrollView
**Learning:** In React Native, `ScrollView` components containing forms should use `keyboardShouldPersistTaps="handled"` to ensure that taps on action buttons are registered even when the keyboard is active, improving the interaction flow.
**Action:** Set `keyboardShouldPersistTaps="handled"` on all form-containing `ScrollView` components.
