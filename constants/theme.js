/**
 * App-wide theme constants for consistent styling
 * Centralized for easy maintenance and theming
 */

export const Colors = {
  primary: '#2D5A27',      // Deep forest green
  primaryLight: '#4A7C59',
  primaryDark: '#1E3D1A',
  accent: '#E8A838',       // Warm amber
  accentLight: '#F5D063',
  background: '#F8F6F1',   // Warm off-white
  surface: '#FFFFFF',
  surfaceVariant: '#F0EDE6',
  text: '#1A1A1A',
  textSecondary: '#5C5C5C',
  textOnPrimary: '#FFFFFF',
  border: '#E0DDD6',
  error: '#C62828',
  success: '#2E7D32',
  ripple: 'rgba(0, 0, 0, 0.1)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  title: 28,
};

export const BorderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const Shadows = {
  sm: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  md: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  lg: {
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
};
