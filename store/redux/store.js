import { configureStore } from "@reduxjs/toolkit";

import favoritesReducer from "./favorites";
import mealsCacheReducer from "./mealsCache";

export const store = configureStore({
  reducer: {
    favoriteMeals: favoritesReducer,
    mealsCache: mealsCacheReducer,
  },
});
