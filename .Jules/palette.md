## 2025-05-14 - Loading states and Accessibility in React Native
**Learning:** Asynchronous action buttons in mobile apps benefit from loading indicators and guarded execution to prevent duplicate submissions. ScrollView components containing interactive forms require `keyboardShouldPersistTaps="handled"` for better tap responsiveness.
**Action:** Always implement `isSaving` state with `ActivityIndicator` for async actions, and use `accessibilityRole="button"` with descriptive labels.
