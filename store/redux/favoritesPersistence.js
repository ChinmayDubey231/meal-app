import AsyncStorage from "@react-native-async-storage/async-storage";
import { store } from "./store";
import { setFavorites } from "./favorites";
import { FAVORITES_STORAGE_KEY } from "./favorites";

/**
 * Load favorites from AsyncStorage and hydrate Redux store
 */
export async function loadFavorites() {
  try {
    const stored = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
    const ids = stored ? JSON.parse(stored) : [];
    store.dispatch(setFavorites({ ids }));
  } catch (error) {
    console.warn("Failed to load favorites:", error);
    store.dispatch(setFavorites({ ids: [] }));
  }
}

/**
 * Save favorites to AsyncStorage
 */
export async function saveFavorites(ids) {
  try {
    await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch (error) {
    console.warn("Failed to save favorites:", error);
  }
}
