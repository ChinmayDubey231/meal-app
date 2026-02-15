# 🍽️ Delicious Meals – React Native Recipe App

A cross-platform mobile application for discovering and saving recipe ideas, built with **React Native** and **Expo**.

![React Native](https://img.shields.io/badge/React%20Native-0.74-61DAFB?style=flat&logo=react)
![Expo](https://img.shields.io/badge/Expo-51-000020?style=flat&logo=expo)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-State%20Management-764ABC?style=flat&logo=redux)

---

## ✨ Features

- **Browse by Category** – 14+ cuisine categories from TheMealDB API
- **Search** – Search hundreds of recipes by name (global search + in-category)
- **Dietary Filters** – Filter by gluten-free, vegan, vegetarian, lactose-free
- **Meal Details** – Full ingredient lists and step-by-step instructions
- **Favorites with Persistence** – Save favorites locally; persists across app restarts
- **Pull-to-Refresh** – Refresh categories and meal lists
- **Loading & Error States** – Graceful handling of network and loading

---

## 🛠 Tech Stack

| Technology                  | Purpose                                |
| --------------------------- | -------------------------------------- |
| **React Native**            | Cross-platform mobile development      |
| **Expo**                    | Development tooling and build pipeline |
| **Redux Toolkit**           | Global state management (favorites)    |
| **TheMealDB API**           | Free recipe API for live data          |
| **React Navigation**        | Stack + Drawer navigation              |
| **AsyncStorage**            | Local persistence for favorites        |
| **React Native Reanimated** | Animations and gestures                |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) or [Expo Go](https://expo.dev/go) on your device

### Installation

```bash
# Clone the repository
git clone https://github.com/ChinmayDubey231/meal-app
cd meal-app

# Install dependencies
npm install

# Start the development server
npm start
```

### Run on Device

- **iOS Simulator**: Press `i` in the terminal after `npm start`
- **Android Emulator**: Press `a` in the terminal after `npm start`
- **Physical Device**: Scan the QR code with Expo Go

---

## 📁 Project Structure

```
meal-app/
├── components/              # Reusable UI components
│   ├── MealsList/           # Meal list and item components
│   ├── MealDetail/          # Detail screen subcomponents
│   ├── FavoritesPersistence.js
│   └── ...
├── screens/                 # Screen-level components
│   ├── CategoriesScreen.js
│   ├── MealsOverviewScreen.js
│   ├── MealDetailScreen.js
│   ├── SearchScreen.js
│   └── FavoritesScreen.js
├── store/redux/             # Redux store and slices
│   ├── store.js
│   ├── favorites.js
│   ├── favoritesPersistence.js
│   └── mealsCache.js
├── services/                # API layer
│   └── mealsApi.js
└── constants/               # Theme, colors, spacing
    └── theme.js
```

---

## 🏗 Architecture Highlights

- **State Management**: Redux Toolkit for favorites; slice-based, predictable updates
- **Navigation**: Native stack + drawer; React Navigation 6
- **Persistence**: AsyncStorage for offline-first favorites (survives app restarts)
- **Theming**: Centralized constants for colors, spacing, typography
- **Component Design**: Reusable, presentational components with clear props

---

## 📱 Screenshots

|        Categories         |      Meal Details      |    Favorites     |
| :-----------------------: | :--------------------: | :--------------: |
| Browse recipes by cuisine | Full recipe with steps | Saved meals list |

---

## 📄 License

MIT
