## 2026-06-13 - AddRecordScreen UX and Accessibility
**Learning:** In React Native ScrollView forms, using `keyboardShouldPersistTaps="handled"` is essential for a smooth UX, allowing buttons to be tapped even when the keyboard is active without requiring an extra tap to dismiss it first.
**Action:** Always include `keyboardShouldPersistTaps="handled"` on ScrollView containers that wrap interactive forms.

**Learning:** Destructive actions like "Clear All" should always trigger a confirmation Alert to prevent accidental data loss, especially in data entry screens.
**Action:** Implement confirmation dialogs for any action that resets or deletes user-entered data.

**Learning:** Providing visual and semantic feedback during async operations (using `isSaving` state, `ActivityIndicator`, and `accessibilityState={{ busy: isSaving }}`) prevents duplicate submissions and informs screen reader users of the ongoing process.
**Action:** Implement the `isSaving` pattern for all primary action buttons involving network or storage writes.
