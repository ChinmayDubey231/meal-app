import { useState, useEffect, useCallback } from "react";
import { useLayoutEffect } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Text,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MealsList from "../components/MealsList/MealsList";
import { Colors, FontSizes, Spacing, BorderRadius } from "../constants/theme";
import { fetchMealsByCategory } from "../services/mealsApi";
import { useDispatch } from "react-redux";
import { cacheMeals } from "../store/redux/mealsCache";

const DIETARY_OPTIONS = [
  { id: "glutenFree", label: "Gluten-free", key: "isGlutenFree" },
  { id: "vegan", label: "Vegan", key: "isVegan" },
  { id: "vegetarian", label: "Vegetarian", key: "isVegetarian" },
  { id: "lactoseFree", label: "Lactose-free", key: "isLactoseFree" },
];

function MealsOverviewScreen({ route, navigation }) {
  const { categoryId, categoryTitle } = route.params || {};
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [dietaryFilters, setDietaryFilters] = useState({});
  const dispatch = useDispatch();

  const loadMeals = useCallback(async () => {
    if (!categoryId) return;
    try {
      setError(null);
      const data = await fetchMealsByCategory(categoryId);
      setMeals(data);
      dispatch(cacheMeals(data));
    } catch (err) {
      setError(err.message || "Failed to load meals");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [categoryId, dispatch]);

  useEffect(() => {
    loadMeals();
  }, [loadMeals]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: categoryTitle || categoryId || "Meals",
    });
  }, [categoryId, categoryTitle, navigation]);

  const filteredMeals = meals.filter((meal) => {
    const matchesSearch =
      !searchQuery.trim() ||
      meal.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDietary = DIETARY_OPTIONS.every((opt) => {
      if (!dietaryFilters[opt.id]) return true;
      return meal[opt.key] === true;
    });
    return matchesSearch && matchesDietary;
  });

  function toggleDietary(id) {
    setDietaryFilters((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  if (loading && !refreshing) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading meals...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <Text
          style={styles.retryText}
          onPress={() => {
            setLoading(true);
            loadMeals();
          }}
        >
          Tap to retry
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search meals..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Ionicons
              name="close-circle"
              size={20}
              color={Colors.textSecondary}
              onPress={() => setSearchQuery("")}
            />
          )}
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersScroll}
        contentContainerStyle={styles.filtersContent}
      >
        {DIETARY_OPTIONS.map((opt) => (
          <View
            key={opt.id}
            style={[
              styles.filterChip,
              dietaryFilters[opt.id] && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                dietaryFilters[opt.id] && styles.filterChipTextActive,
              ]}
              onPress={() => toggleDietary(opt.id)}
            >
              {opt.label}
            </Text>
          </View>
        ))}
      </ScrollView>
      {filteredMeals.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="restaurant-outline" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyText}>
            {searchQuery || Object.values(dietaryFilters).some(Boolean)
              ? "No meals match your filters"
              : "No meals in this category"}
          </Text>
        </View>
      ) : (
        <MealsList
          items={filteredMeals}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                loadMeals();
              }}
              colors={[Colors.primary]}
            />
          }
        />
      )}
    </View>
  );
}

export default MealsOverviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchRow: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.text,
    paddingVertical: 0,
  },
  filtersScroll: {
    maxHeight: 44,
    marginBottom: Spacing.xs,
  },
  filtersContent: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surfaceVariant,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  filterChipTextActive: {
    color: Colors.textOnPrimary,
    fontWeight: "600",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
    padding: Spacing.xl,
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  errorText: {
    fontSize: FontSizes.md,
    color: Colors.error,
    textAlign: "center",
  },
  retryText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.primary,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  emptyText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: "center",
  },
});
