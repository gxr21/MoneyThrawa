## 2026-05-06 - Confirmation for Destructive Actions
**Learning:** In mobile applications, users can easily tap the wrong button. Critical or destructive actions, like clearing a multi-field form, should always require user confirmation to prevent accidental data loss.
**Action:** Always implement a confirmation `Alert` before executing destructive state resets or data deletions.

## 2026-05-06 - React Native Accessibility Fundamentals
**Learning:** Standard ARIA attributes used in web development do not work in React Native. Mobile accessibility relies on `accessibilityLabel`, `accessibilityRole`, and `accessibilityHint`.
**Action:** For every interactive element, ensure `accessibilityLabel` is descriptive, `accessibilityRole` (like 'button') is set, and `accessibilityHint` provides context for the action's result.
