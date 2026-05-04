## 2024-05-14 - Mobile UX & Accessibility Essentials
**Learning:** Destructive actions in the mobile app (like 'Clear All') lacked confirmation prompts, risking accidental data loss. Additionally, standard React Native interactive components require explicit `accessibilityLabel` and `accessibilityRole` as they do not automatically map to web-style ARIA attributes.
**Action:** Always implement `Alert.alert` for destructive operations and ensure every `TouchableOpacity` or custom button has descriptive accessibility props.
