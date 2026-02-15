import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSizes, Spacing } from "../../constants/theme";

function Subtitle({ children }) {
  return (
    <View style={styles.subtitleContainer}>
      <Text style={styles.subtitle}>{children}</Text>
    </View>
  );
}

export default Subtitle;

const styles = StyleSheet.create({
  subtitle: {
    color: Colors.primary,
    fontSize: FontSizes.lg,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitleContainer: {
    padding: Spacing.sm,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    borderBottomColor: Colors.primary,
    borderBottomWidth: 2,
  },
});
