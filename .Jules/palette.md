## 2025-05-15 - Interactive Form Accessibility and Responsiveness
**Learning:** In React Native, forms inside a `ScrollView` often require `keyboardShouldPersistTaps="handled"` to ensure that buttons can be pressed while the keyboard is active without requiring two taps. Additionally, using `accessibilityState={{ busy: isSaving }}` on buttons provides crucial context for screen reader users during asynchronous operations.
**Action:** Always apply `keyboardShouldPersistTaps="handled"` to ScrollView-based forms and manage `accessibilityState` for all async action buttons.
