import { StyleSheet, Text, View } from "react-native";
import { Colors, BorderRadius, FontSizes, Spacing } from "../../constants/theme";

function List({ data }) {
  return data.map((dataPoint) => (
    <View key={dataPoint} style={styles.listItem}>
      <Text style={styles.itemText}>{dataPoint}</Text>
    </View>
  ));
}

export default List;

const styles = StyleSheet.create({
  listItem: {
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    marginVertical: Spacing.xs,
    marginHorizontal: Spacing.md,
    backgroundColor: Colors.surfaceVariant,
  },
  itemText: {
    color: Colors.text,
    textAlign: "center",
    fontSize: FontSizes.sm,
    lineHeight: 20,
  },
});
