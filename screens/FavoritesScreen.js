import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import MealsList from "../components/MealsList/MealsList";
import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors, FontSizes, Spacing } from "../constants/theme";
import { fetchMealDetails } from "../services/mealsApi";
import { cacheMeal } from "../store/redux/mealsCache";

function FavoritesScreen() {
  const favoriteMealsIds = useSelector((state) => state.favoriteMeals.ids);
  const cachedMeals = useSelector((state) => state.mealsCache);
  const dispatch = useDispatch();

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadFavorites();
  }, [favoriteMealsIds.join(",")]);

  async function loadFavorites() {
    if (favoriteMealsIds.length === 0) {
      setMeals([]);
      setLoading(false);
      setRefreshing(false);
      return;
    }
    try {
      const results = await Promise.all(
        favoriteMealsIds.map(async (id) => {
          if (cachedMeals[id]) return cachedMeals[id];
          const meal = await fetchMealDetails(id);
          if (meal) dispatch(cacheMeal(meal));
          return meal;
        })
      );
      setMeals(results.filter(Boolean));
    } catch (err) {
      setMeals([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function onRefresh() {
    setRefreshing(true);
    loadFavorites();
  }

  if (favoriteMealsIds.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="heart-outline"
          size={80}
          color={Colors.primaryLight}
          style={styles.icon}
        />
        <Text style={styles.title}>No favorites yet</Text>
        <Text style={styles.subtitle}>
          Browse categories or search, then tap the star on any meal to save it
          here.
        </Text>
      </View>
    );
  }

  if (loading && !refreshing) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading favorites...</Text>
      </View>
    );
  }

  if (meals.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="heart-dislike-outline" size={64} color={Colors.textSecondary} />
        <Text style={styles.subtitle}>Could not load favorites. Pull to retry.</Text>
        <View style={styles.refreshHint} />
      </View>
    );
  }

  return (
    <MealsList
      items={meals}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[Colors.primary]}
        />
      }
    />
  );
}

export default FavoritesScreen;

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
    padding: Spacing.xl,
  },
  icon: {
    marginBottom: Spacing.md,
    opacity: 0.6,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  refreshHint: {
    height: 1,
  },
});
