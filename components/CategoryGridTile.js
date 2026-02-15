import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, BorderRadius, Shadows, FontSizes } from "../constants/theme";

function CategoryGridTile({ title, color, colorEnd, icon, onPress }) {
  return (
    <View style={[styles.gridItem, Shadows.md]}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        android_ripple={{ color: "rgba(255,255,255,0.4)" }}
        onPress={onPress}
      >
        <LinearGradient
          colors={[color, colorEnd || color]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <View style={styles.iconCircle}>
            <Ionicons name={icon || "restaurant"} size={36} color="rgba(255,255,255,0.95)" />
          </View>
          <Text style={styles.title}>{title}</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

export default CategoryGridTile;

const styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: Spacing.md,
    height: 160,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    ...Shadows.md,
  },
  button: {
    flex: 1,
    borderRadius: BorderRadius.lg,
  },
  buttonPressed: {
    opacity: 0.9,
  },
  gradient: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: BorderRadius.lg,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  title: {
    fontWeight: "700",
    fontSize: FontSizes.lg,
    color: "#FFFFFF",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
