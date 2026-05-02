## 2025-05-15 - [Destructive Action Confirmation]
**Learning:** Destructive actions in mobile forms (like "Clear All") can lead to user frustration if triggered accidentally. Using a native confirmation dialog (`Alert.alert`) provides a safety net and follows platform UX conventions.
**Action:** Always wrap destructive state-clearing logic in a confirmation alert to ensure user intent.
