## 2025-05-15 - Enhancing Form UX and Accessibility in React Native

**Learning:** When building forms in React Native, three critical micro-UX patterns significantly improve the experience:
1. **Async Feedback:** Asynchronous actions must have a loading state (`isSaving`) and visual indicator (`ActivityIndicator`) to prevent duplicate submissions and provide immediate feedback.
2. **Destructive Action Safety:** Global "Clear" or "Delete" actions should always be guarded by a confirmation `Alert` to prevent accidental data loss.
3. **Accessibility over ARIA:** Standard web ARIA attributes don't work; instead, `accessibilityLabel`, `accessibilityRole`, and `accessibilityHint` must be used for screen reader support.
4. **Keyboard Interaction:** `keyboardShouldPersistTaps="handled"` on `ScrollView` is essential so that users can tap buttons while the keyboard is still visible without requiring a double tap (one to dismiss, one to click).

**Action:** Always implement a `finally` block to reset loading states, wrap destructive actions in `Alert.alert`, and consistently apply React Native-specific accessibility props to interactive components.
