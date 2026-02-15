import { useState, useEffect, useCallback } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";
import { useLayoutEffect } from "react";
import IconButton from "../components/IconButton";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../store/redux/favorites";
import { cacheMeal } from "../store/redux/mealsCache";
import { Colors, Spacing } from "../constants/theme";
import { fetchMealDetails } from "../services/mealsApi";

function MealDetailScreen({ route, navigation }) {
  const favoriteMealsIds = useSelector((state) => state.favoriteMeals.ids);
  const cachedMeals = useSelector((state) => state.mealsCache);
  const dispatch = useDispatch();

  const mealId = route.params.id;
  const [meal, setMeal] = useState(cachedMeals[mealId] || null);
  const [loading, setLoading] = useState(!cachedMeals[mealId]);
  const [error, setError] = useState(null);

  const mealIsFavorite = favoriteMealsIds.includes(mealId);

  const changeFavoriteStatusHandler = useCallback(() => {
    if (mealIsFavorite) {
      dispatch(removeFavorite({ id: mealId }));
    } else {
      dispatch(addFavorite({ id: mealId }));
    }
  }, [mealIsFavorite, mealId, dispatch]);

  useEffect(() => {
    const cached = cachedMeals[mealId];
    if (cached && cached.ingredients) {
      setMeal(cached);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    let cancelled = false;
    async function load() {
      try {
        const data = await fetchMealDetails(mealId);
        if (!cancelled && data) {
          setMeal(data);
          dispatch(cacheMeal(data));
        } else if (!cancelled) {
          setError("Meal not found");
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load meal");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [mealId, dispatch]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon={mealIsFavorite ? "star" : "star-outline"}
          color={Colors.textOnPrimary}
          onPress={changeFavoriteStatusHandler}
        />
      ),
    });
  }, [navigation, mealIsFavorite, changeFavoriteStatusHandler]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading meal...</Text>
      </View>
    );
  }

  if (error || !meal) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error || "Meal not found"}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.rootContainer} contentContainerStyle={styles.content}>
      <View>
        <Image style={styles.image} source={{ uri: meal.imageUrl }} />
        <Text style={styles.title}>{meal.title}</Text>
        <MealDetails
          duration={meal.duration}
          affordability={meal.affordability}
          complexity={meal.complexity}
          textStyle={styles.detailText}
        />
        <View style={styles.listOuterContainer}>
          <View style={styles.listContainer}>
            <Subtitle>Ingredients</Subtitle>
            <List data={meal.ingredients || []} />
            <Subtitle>Steps</Subtitle>
            <List data={meal.steps || []} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default MealDetailScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    margin: 24,
    paddingBottom: 32,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 12,
    overflow: "hidden",
  },
  title: {
    fontWeight: "700",
    fontSize: 24,
    margin: 16,
    textAlign: "center",
    color: Colors.text,
  },
  detailText: {
    color: Colors.textSecondary,
  },
  listOuterContainer: {
    alignItems: "center",
  },
  listContainer: {
    width: "90%",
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
    fontSize: 16,
    color: Colors.textSecondary,
  },
  errorText: {
    fontSize: 16,
    color: Colors.error,
    textAlign: "center",
  },
});
