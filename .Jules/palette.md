## 2026-07-06 - Loading feedback and accessibility in AddRecordScreen
**Learning:** Adding a loading state with `ActivityIndicator` and disabling buttons during async storage operations significantly improves the perceived responsiveness and prevents duplicate submissions in React Native. Explicitly adding `accessibilityRole` and `accessibilityLabel` ensures the application is usable with screen readers.
**Action:** Always include `isSaving` state and accessibility attributes for interactive elements in React Native forms.
