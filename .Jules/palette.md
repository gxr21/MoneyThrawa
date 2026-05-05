# Palette's Journal - Critical UX Learnings

This journal tracks critical UX and accessibility learnings for the finance application.

## 2025-05-14 - Confirming Destructive Actions
**Learning:** Users often click "Clear All" by accident, leading to frustration from data loss. Destructive actions in mobile apps should always have a confirmation step.
**Action:** Always wrap "Clear All" or "Delete" actions in an `Alert.alert` with a confirmation button.

## 2025-05-14 - Preventing Duplicate Submissions
**Learning:** Slow network or processing can lead users to tap "Submit" multiple times, creating duplicate records.
**Action:** Implement a loading state (`isSaving`) to disable submit buttons during asynchronous operations.

## 2025-05-14 - Keyboard Interaction in Forms
**Learning:** On mobile, if a form is inside a `ScrollView`, tapping a button while the keyboard is up might only dismiss the keyboard instead of triggering the button.
**Action:** Use `keyboardShouldPersistTaps="handled"` on `ScrollView` to ensure button taps are registered immediately.
