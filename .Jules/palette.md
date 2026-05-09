## 2025-05-15 - Improving Form Safety and Accessibility in React Native

**Learning:** Destructive actions like "Clear All" in a mobile form should always have a confirmation dialog to prevent accidental data loss. Additionally, React Native components require explicit `accessibilityLabel` and `accessibilityRole` to be screen-reader friendly, as they don't inherit web-standard ARIA attributes.

**Action:** Always wrap destructive operations in `Alert.alert` and ensure all interactive elements have appropriate accessibility props. Use `ActivityIndicator` in buttons for async feedback to prevent double submissions.
