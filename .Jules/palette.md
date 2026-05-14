## 2025-05-15 - AddRecordScreen UX Enhancement
**Learning:** Forms in this app lacked feedback for asynchronous operations and confirmation for destructive actions, which can lead to user frustration or accidental data loss. Additionally, keyboard interaction with buttons in ScrollViews was suboptimal.
**Action:** Always implement `isSaving` states with `ActivityIndicator` for primary actions, use `Alert.alert` for "Clear All" or "Delete" actions, and set `keyboardShouldPersistTaps="handled"` on ScrollViews containing forms.
