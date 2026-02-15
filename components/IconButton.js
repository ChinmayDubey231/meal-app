import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Spacing } from "../constants/theme";

function IconButton({ onPress, icon, color }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      android_ripple={{ color: "rgba(255,255,255,0.3)" }}
    >
      <Ionicons name={icon} size={24} color={color} />
    </Pressable>
  );
}

export default IconButton;

const styles = StyleSheet.create({
  button: {
    padding: Spacing.sm,
    marginRight: Spacing.xs,
  },
  pressed: {
    opacity: 0.7,
  },
});
