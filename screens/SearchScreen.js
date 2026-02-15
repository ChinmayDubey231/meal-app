import { useState } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Text,
  ActivityIndicator,
  Keyboard,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MealsList from "../components/MealsList/MealsList";
import { Colors, FontSizes, Spacing, BorderRadius } from "../constants/theme";
import { searchMeals } from "../services/mealsApi";
import { useDispatch } from "react-redux";
import { cacheMeals } from "../store/redux/mealsCache";

const DIETARY_OPTIONS = [
  { id: "glutenFree", label: "Gluten-free", key: "isGlutenFree" },
  { id: "vegan", label: "Vegan", key: "isVegan" },
  { id: "vegetarian", label: "Vegetarian", key: "isVegetarian" },
  { id: "lactoseFree", label: "Lactose-free", key: "isLactoseFree" },
];

function SearchScreen() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [dietaryFilters, setDietaryFilters] = useState({});
  const dispatch = useDispatch();

  async function doSearch() {
    if (query.trim().length < 2) return;
    Keyboard.dismiss();
    setLoading(true);
    setSearched(true);
    try {
      const data = await searchMeals(query);
      setMeals(data);
      dispatch(cacheMeals(data));
    } catch (err) {
      setMeals([]);
    } finally {
      setLoading(false);
    }
  }

  const filteredMeals = meals.filter((meal) => {
    return DIETARY_OPTIONS.every((opt) => {
      if (!dietaryFilters[opt.id]) return true;
      return meal[opt.key] === true;
    });
  });

  function toggleDietary(id) {
    setDietaryFilters((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search all meals (min 2 chars)..."
            placeholderTextColor={Colors.textSecondary}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={doSearch}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable
              onPress={() => {
                setQuery("");
                setMeals([]);
                setSearched(false);
              }}
            >
              <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
            </Pressable>
          )}
        </View>
        <Pressable style={styles.searchButton} onPress={doSearch}>
          <Ionicons name="arrow-forward" size={24} color={Colors.textOnPrimary} />
        </Pressable>
      </View>
      <View style={styles.filtersRow}>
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
      </View>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Searching...</Text>
        </View>
      ) : !searched ? (
        <View style={styles.centered}>
          <Ionicons name="search-outline" size={80} color={Colors.primaryLight} />
          <Text style={styles.hintText}>Enter at least 2 characters to search</Text>
          <Text style={styles.hintSubtext}>Search across hundreds of recipes</Text>
        </View>
      ) : filteredMeals.length === 0 ? (
        <View style={styles.centered}>
          <Ionicons name="sad-outline" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyText}>
            {Object.values(dietaryFilters).some(Boolean)
              ? "No meals match your filters"
              : "No meals found. Try different keywords."}
          </Text>
        </View>
      ) : (
        <MealsList items={filteredMeals} />
      )}
    </View>
  );
}

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchRow: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
    gap: Spacing.sm,
    alignItems: "center",
  },
  searchBox: {
    flex: 1,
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
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  filtersRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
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
    padding: Spacing.xl,
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  hintText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.lg,
    fontWeight: "600",
    color: Colors.text,
    textAlign: "center",
  },
  hintSubtext: {
    marginTop: Spacing.xs,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  emptyText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: "center",
  },
});
