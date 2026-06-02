## 2025-05-14 - Mobile Form UX Best Practices
**Learning:** ScrollView wrappers for interactive forms in React Native should use `keyboardShouldPersistTaps="handled"` to ensure buttons register taps while the keyboard is visible. Additionally, buttons with loading states must use `accessibilityState={{ busy: isSaving }}` to inform screen readers of the asynchronous process.
**Action:** Always apply `keyboardShouldPersistTaps` to form ScrollViews and `accessibilityState` to async buttons.
