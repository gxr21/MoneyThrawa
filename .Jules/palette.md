## 2025-05-15 - [React Native Accessibility & Loading States]
**Learning:** React Native requires specific accessibility properties (`accessibilityLabel`, `accessibilityHint`, `accessibilityRole`) instead of standard web ARIA attributes. Also, providing immediate visual feedback and disabling buttons during async operations (`isSaving` pattern) is a critical micro-UX win for mobile apps to prevent double-submissions.
**Action:** Always use RN-specific accessibility props and implement loading states for all async actions in mobile screens.
