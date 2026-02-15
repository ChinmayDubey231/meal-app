import { createSlice } from "@reduxjs/toolkit";

const FAVORITES_STORAGE_KEY = "@delicious_meals_favorites";

const favoriteSlice = createSlice({
  name: "favorites",
  initialState: {
    ids: [],
    _hydrated: false,
  },
  reducers: {
    addFavorite: (state, action) => {
      if (!state.ids.includes(action.payload.id)) {
        state.ids.push(action.payload.id);
      }
    },
    removeFavorite: (state, action) => {
      const index = state.ids.indexOf(action.payload.id);
      if (index >= 0) {
        state.ids.splice(index, 1);
      }
    },
    setFavorites: (state, action) => {
      state.ids = action.payload.ids ?? [];
      state._hydrated = true;
    },
  },
});

export const addFavorite = favoriteSlice.actions.addFavorite;
export const removeFavorite = favoriteSlice.actions.removeFavorite;
export const setFavorites = favoriteSlice.actions.setFavorites;
export { FAVORITES_STORAGE_KEY };
export default favoriteSlice.reducer;
