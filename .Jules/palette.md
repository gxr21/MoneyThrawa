## 2025-05-14 - Loading States and Accessibility in Mobile Forms
**Learning:** React Native buttons and inputs require explicit `accessibilityLabel` and `accessibilityRole` as they don't inherit them from labels like web elements. Additionally, `keyboardShouldPersistTaps="handled"` is essential for ScrollView-based forms to ensure button taps aren't swallowed by the keyboard dismissal.
**Action:** Always include accessibility props and `isSaving` state logic for primary action buttons, and ensure ScrollView containers in forms have `keyboardShouldPersistTaps` set.
