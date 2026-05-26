## 2026-05-26 - React Native Form Interaction & Accessibility
**Learning:** In React Native, ScrollView containers for forms should use keyboardShouldPersistTaps="handled" to allow button interactions while the keyboard is visible. Additionally, using accessibilityState={{ busy: isSaving }} on buttons provides critical context to screen readers during async operations.
**Action:** Always wrap interactive forms in ScrollView with keyboardShouldPersistTaps="handled" and use accessibilityState to reflect async progress on buttons.
