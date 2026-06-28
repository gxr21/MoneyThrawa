## 2026-06-28 - [Persistent Accessibility Labels for Loading States]
**Learning:** When replacing button text with an ActivityIndicator during an async operation, the button loses its screen-reader context. A persistent 'accessibilityLabel' on the 'TouchableOpacity' ensures the button's purpose remains clear to accessibility tools.
**Action:** Always provide an 'accessibilityLabel' on buttons that dynamically change their children during processing.
