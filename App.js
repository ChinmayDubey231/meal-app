import { StatusBar } from "expo-status-bar";
import CategoriesScreen from "./screens/CategoriesScreen";
import SearchScreen from "./screens/SearchScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MealsOverviewScreen from "./screens/MealsOverviewScreen";
import MealDetailScreen from "./screens/MealDetailScreen";
import { createDrawerNavigator } from "@react-navigation/drawer";
import FavoritesScreen from "./screens/FavoritesScreen";
import { Ionicons } from "@expo/vector-icons";
import { Provider } from "react-redux";
import { store } from "./store/redux/store";
import FavoritesPersistence from "./components/FavoritesPersistence";
import { Colors } from "./constants/theme";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const headerScreenOptions = {
  headerStyle: { backgroundColor: Colors.primary },
  headerTintColor: Colors.textOnPrimary,
  headerTitleStyle: { fontWeight: "600", fontSize: 18 },
};

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        ...headerScreenOptions,
        sceneContainerStyle: { backgroundColor: Colors.background },
        drawerContentStyle: { backgroundColor: Colors.surface },
        drawerInactiveTintColor: Colors.textSecondary,
        drawerActiveTintColor: Colors.primary,
        drawerActiveBackgroundColor: Colors.surfaceVariant,
      }}
    >
      <Drawer.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          title: "All Categories",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: "Search Meals",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="search" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="star" color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <Provider store={store}>
        <FavoritesPersistence>
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                ...headerScreenOptions,
                contentStyle: { backgroundColor: Colors.background },
              }}
            >
            <Stack.Screen
              name="Drawer"
              component={DrawerNavigator}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="MealsOverview"
              component={MealsOverviewScreen}
            />
            <Stack.Screen
              name="MealDetailScreen"
              component={MealDetailScreen}
              options={{
                title: "About the Meal!",
              }}
            />
            </Stack.Navigator>
          </NavigationContainer>
        </FavoritesPersistence>
      </Provider>
    </>
  );
}
