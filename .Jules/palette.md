## 2026-05-31 - Improving Form Interaction in React Native
**Learning:** React Native ScrollViews containing forms should use `keyboardShouldPersistTaps="handled"` to prevent the keyboard dismissal from swallowing button taps. Additionally, implementing `isSaving` state with `ActivityIndicator` and `accessibilityState={{ busy: isSaving }}` provides necessary feedback for async operations.
**Action:** Always check ScrollView props in forms and ensure async buttons have loading states and busy indicators for screen readers.
