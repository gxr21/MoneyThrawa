## 2026-05-15 - [Form UX and Accessibility Improvements]
**Learning:** React Native forms benefit greatly from keyboard persistence and explicit accessibility states. Specifically, `keyboardShouldPersistTaps="handled"` on `ScrollView` prevents double-tapping to trigger buttons, and `accessibilityState={{ busy: isSaving }}` informs screen readers of background processes.
**Action:** Always include keyboard persistence and busy states in asynchronous form actions.
