import { useNavigation } from "@react-navigation/native";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MealDetails from "../MealDetails";
import { Colors, BorderRadius, Shadows, FontSizes, Spacing } from "../../constants/theme";

function MealItem({
  id,
  title,
  imageUrl,
  duration,
  complexity,
  affordability,
}) {
  const navigation = useNavigation();
  function pressHandler() {
    navigation.navigate("MealDetailScreen", {
      id,
    });
  }

  return (
    <View style={styles.mealItem}>
      <Pressable
        style={({ pressed }) => [pressed && styles.buttonPressed]}
        android_ripple={{ color: "#ccc", borderless: true }}
        onPress={pressHandler}
      >
        <View style={styles.innerContainer}>
          <View>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.title}>{title}</Text>
          </View>
          <MealDetails
            duration={duration}
            affordability={affordability}
            complexity={complexity}
          />
        </View>
      </Pressable>
    </View>
  );
}

export default MealItem;

const styles = StyleSheet.create({
  mealItem: {
    margin: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    backgroundColor: Colors.surface,
    ...Shadows.md,
  },
  innerContainer: {
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 200,
  },
  title: {
    fontWeight: "600",
    textAlign: "center",
    fontSize: FontSizes.lg,
    margin: Spacing.sm,
    color: Colors.text,
  },
  buttonPressed: {
    opacity: 0.9,
  },
});
