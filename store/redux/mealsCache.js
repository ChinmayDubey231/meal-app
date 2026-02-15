import { createSlice } from "@reduxjs/toolkit";

const mealsCacheSlice = createSlice({
  name: "mealsCache",
  initialState: {},
  reducers: {
    cacheMeal: (state, action) => {
      const meal = action.payload;
      if (meal && meal.id) {
        state[meal.id] = meal;
      }
    },
    cacheMeals: (state, action) => {
      const meals = action.payload;
      if (Array.isArray(meals)) {
        meals.forEach((meal) => {
          if (meal && meal.id) state[meal.id] = meal;
        });
      }
    },
  },
});

export const { cacheMeal, cacheMeals } = mealsCacheSlice.actions;
export default mealsCacheSlice.reducer;
