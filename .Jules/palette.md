## 2025-05-15 - Improving Form Interaction in ScrollViews
**Learning:** In React Native, ScrollViews by default require two taps to trigger a button if the keyboard is open (one to dismiss keyboard, one to click). Using `keyboardShouldPersistTaps="handled"` allows the button tap to be registered immediately while still dismissing the keyboard if the tap was handled by a child component.
**Action:** Always apply `keyboardShouldPersistTaps="handled"` to ScrollView wrappers containing interactive forms to ensure smooth one-tap interactions.

## 2025-05-15 - Async Action Feedback and Prevention
**Learning:** Users may double-tap action buttons during network or storage latency. Implementing an `isSaving` state that both shows an `ActivityIndicator` and disables the button (with `accessibilityState={{ busy: true }}`) provides necessary visual and assistive feedback while preventing duplicate data entries.
**Action:** Use a combination of `isSaving` state, `disabled` prop, and `ActivityIndicator` for all primary asynchronous actions.
