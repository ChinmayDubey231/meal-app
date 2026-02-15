import { useEffect } from "react";
import { useSelector } from "react-redux";
import { loadFavorites, saveFavorites } from "../store/redux/favoritesPersistence";

/**
 * Handles loading favorites from AsyncStorage on mount
 * and persisting changes when favorites are updated
 */
function FavoritesPersistence({ children }) {
  const favoriteIds = useSelector((state) => state.favoriteMeals.ids);
  const hydrated = useSelector((state) => state.favoriteMeals._hydrated);

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveFavorites(favoriteIds);
    }
  }, [favoriteIds, hydrated]);

  return children;
}

export default FavoritesPersistence;
