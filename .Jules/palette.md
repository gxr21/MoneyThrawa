## 2025-05-14 - Interactive Forms in ScrollView
**Learning:** In React Native, ScrollView often intercepts touch events to handle scrolling, which can require a second tap to trigger an interactive element if the keyboard is open.
**Action:** Always use `keyboardShouldPersistTaps="handled"` on ScrollView components that wrap forms to ensure primary actions are registered immediately.

## 2025-05-14 - Async Action Feedback
**Learning:** Users lack visibility into background processes for data persistence, leading to duplicate taps and potential data corruption.
**Action:** Implement `isSaving` state with `ActivityIndicator` and `accessibilityState={{ busy: true }}` to provide visual and semantic feedback during async operations.
