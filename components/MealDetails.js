import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSizes, Spacing } from "../constants/theme";

function MealDetails({
  duration,
  complexity,
  affordability,
  style,
  textStyle,
}) {
  const dur = duration != null ? `${duration}m` : "—";
  const comp = complexity ? complexity.toUpperCase() : "—";
  const aff = affordability ? affordability.toUpperCase() : "—";
  return (
    <View style={[styles.details, style]}>
      <Text style={[styles.detailItem, textStyle]}>{dur}</Text>
      <Text style={[styles.detailItem, textStyle]}>{comp}</Text>
      <Text style={[styles.detailItem, textStyle]}>{aff}</Text>
    </View>
  );
}

export default MealDetails;

const styles = StyleSheet.create({
  details: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.sm,
    gap: Spacing.sm,
  },
  detailItem: {
    marginHorizontal: Spacing.xs,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
});
