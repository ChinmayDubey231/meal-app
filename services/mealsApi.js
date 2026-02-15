const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const CATEGORY_STYLES = {
  Beef: { color: "#c62828", colorEnd: "#8e0000", icon: "nutrition" },
  Chicken: { color: "#ff9800", colorEnd: "#e65100", icon: "restaurant" },
  Dessert: { color: "#e91e63", colorEnd: "#ad1457", icon: "ice-cream" },
  Lamb: { color: "#795548", colorEnd: "#5d4037", icon: "restaurant" },
  Miscellaneous: { color: "#9e9e9e", colorEnd: "#616161", icon: "ellipsis-horizontal" },
  Pasta: { color: "#f44336", colorEnd: "#c62828", icon: "pizza" },
  Pork: { color: "#ff5722", colorEnd: "#bf360c", icon: "restaurant" },
  Seafood: { color: "#2196f3", colorEnd: "#1565c0", icon: "fish" },
  Side: { color: "#8bc34a", colorEnd: "#558b2f", icon: "nutrition" },
  Starter: { color: "#00bcd4", colorEnd: "#00838f", icon: "restaurant" },
  Vegan: { color: "#4caf50", colorEnd: "#2e7d32", icon: "leaf" },
  Vegetarian: { color: "#8bc34a", colorEnd: "#558b2f", icon: "leaf" },
  Breakfast: { color: "#ffc107", colorEnd: "#ff8f00", icon: "cafe" },
  Goat: { color: "#795548", colorEnd: "#5d4037", icon: "restaurant" },
};

function getCategoryStyle(strCategory) {
  return (
    CATEGORY_STYLES[strCategory] || {
      color: "#607d8b",
      colorEnd: "#455a64",
      icon: "restaurant",
    }
  );
}

function parseDietaryFromTags(strTags) {
  if (!strTags) return { isGlutenFree: false, isVegan: false, isVegetarian: false, isLactoseFree: false };
  const tags = strTags.toLowerCase().split(",").map((t) => t.trim());
  return {
    isGlutenFree: tags.some((t) => t.includes("gluten") || t.includes("gluten-free")),
    isVegan: tags.some((t) => t.includes("vegan")),
    isVegetarian: tags.some((t) => t.includes("vegetarian") || t.includes("vegan")),
    isLactoseFree: tags.some((t) => t.includes("lactose") || t.includes("dairy-free")),
  };
}

function buildIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`] || "";
    if (ing && ing.trim()) {
      ingredients.push(`${measure.trim()} ${ing.trim()}`.trim());
    }
  }
  return ingredients;
}

function buildSteps(strInstructions) {
  if (!strInstructions) return [];
  return strInstructions
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/categories.php`);
  const data = await res.json();
  if (!data.categories) return [];
  return data.categories.map((c) => {
    const style = getCategoryStyle(c.strCategory);
    return {
      id: c.strCategory,
      title: c.strCategory,
      color: style.color,
      colorEnd: style.colorEnd,
      icon: style.icon,
    };
  });
}

export async function fetchMealsByCategory(categoryName) {
  const res = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(categoryName)}`);
  const data = await res.json();
  if (!data.meals) return [];
  // TheMealDB "Vegan" and "Vegetarian" are actual categories - meals there are inherently vegan/vegetarian
  const categoryBasedDietary = {
    Vegan: { isVegan: true, isVegetarian: true },
    Vegetarian: { isVegetarian: true },
  };
  const dietary = categoryBasedDietary[categoryName] || {};
  return data.meals.map((m) => ({
    id: m.idMeal,
    title: m.strMeal,
    imageUrl: m.strMealThumb,
    categoryIds: [categoryName],
    duration: null,
    complexity: "simple",
    affordability: "affordable",
    isGlutenFree: false,
    isVegan: false,
    isVegetarian: false,
    isLactoseFree: false,
    ...dietary,
    _needsDetailFetch: true,
  }));
}

export async function fetchMealDetails(mealId) {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${mealId}`);
  const data = await res.json();
  if (!data.meals || data.meals.length === 0) return null;
  const m = data.meals[0];
  const dietary = parseDietaryFromTags(m.strTags);
  return {
    id: m.idMeal,
    title: m.strMeal,
    imageUrl: m.strMealThumb,
    categoryIds: m.strCategory ? [m.strCategory] : [],
    duration: 30,
    complexity: "simple",
    affordability: "affordable",
    ingredients: buildIngredients(m),
    steps: buildSteps(m.strInstructions),
    ...dietary,
  };
}

export async function searchMeals(query) {
  if (!query || query.trim().length < 2) return [];
  const res = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query.trim())}`);
  const data = await res.json();
  if (!data.meals) return [];
  // search.php returns FULL meal objects with strTags - parse dietary from tags
  return data.meals.map((m) => {
    const dietary = parseDietaryFromTags(m.strTags);
    const categoryBased = m.strCategory === "Vegan" 
      ? { isVegan: true, isVegetarian: true } 
      : m.strCategory === "Vegetarian" 
        ? { isVegetarian: true } 
        : {};
    return {
      id: m.idMeal,
      title: m.strMeal,
      imageUrl: m.strMealThumb,
      categoryIds: m.strCategory ? [m.strCategory] : [],
      duration: null,
      complexity: "simple",
      affordability: "affordable",
      isGlutenFree: dietary.isGlutenFree,
      isVegan: dietary.isVegan || categoryBased.isVegan,
      isVegetarian: dietary.isVegetarian || categoryBased.isVegetarian,
      isLactoseFree: dietary.isLactoseFree,
      _needsDetailFetch: true,
    };
  });
}
