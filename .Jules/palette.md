## 2026-06-17 - AddRecordScreen UX Enhancements
**Learning:** Destructive actions like "Clear All" in a mobile form should always trigger a confirmation Alert to prevent accidental data loss. Providing visual feedback via ActivityIndicator and disabling buttons during async save operations (isSaving state) improves perceived performance and prevents duplicate submissions.
**Action:** Always implement confirmation alerts for destructive actions and use isSaving state with ActivityIndicator for primary action buttons.
