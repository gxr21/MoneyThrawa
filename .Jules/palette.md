## 2026-07-03 - Loading States and Destructive Actions in React Native

**Learning:** In React Native, the `Alert.alert` does not block execution. Therefore, setting `setIsSaving(false)` in a `finally` block will re-enable buttons immediately when an alert appears, which is desirable for allowing users to correct validation errors. Additionally, using `accessibilityState={{ busy: isSaving }}` provides necessary context to screen readers during asynchronous processes.

**Action:** Always implement a loading state (e.g., `isSaving`) for primary action buttons to prevent duplicate submissions and use `ActivityIndicator` for visual feedback. Use the `destructive` style in confirmation alerts for irreversible actions to follow platform conventions.
