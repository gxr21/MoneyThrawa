## 2026-06-30 - Destructive actions confirmation
**Learning:** Destructive actions in the mobile app, such as 'Clear All' in AddRecordScreen.js, must trigger a confirmation Alert to prevent accidental data loss.
**Action:** Always implement Alert.alert for non-reversible actions with 'cancel' and 'destructive' button styles.

## 2026-06-30 - Loading states in action buttons
**Learning:** When implementing loading states in primary action buttons, the ActivityIndicator component should typically use color="white" for optimal visibility against dark backgrounds.
**Action:** Use <ActivityIndicator color="white" /> when isSaving is true and the button background is dark.

## 2026-06-30 - Accessibility for icon-only and dynamic buttons
**Learning:** Using 'accessibilityState={{ busy: isSaving }}' on interactive elements provides necessary context to screen readers during asynchronous processes in the React Native application.
**Action:** Include accessibilityState and accessibilityRole="button" on all TouchableOpacity components that trigger async actions.
