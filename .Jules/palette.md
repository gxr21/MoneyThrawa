## 2025-05-14 - Loading states and double-submission protection
**Learning:** In React Native, asynchronous action buttons lack built-in loading states. Implementing an `isSaving` state with `ActivityIndicator` and a guard clause prevents duplicate data entries and provides essential visual feedback.
**Action:** Always implement a loading guard and spinner for primary async actions.

## 2025-05-14 - Interactive ScrollView behavior
**Learning:** Default `ScrollView` behavior in React Native requires two taps to trigger a button if the keyboard is open (one to dismiss, one to click).
**Action:** Use `keyboardShouldPersistTaps="handled"` on `ScrollView` containers that wrap form inputs and buttons to ensure a single tap registers correctly.
