import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Breakpoints
export const BREAKPOINTS = {
  small: 375,
  medium: 768,
  large: 1024,
};

// Taille de base pour le scaling (iPhone 11 Pro)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

/**
 * Scale une valeur en fonction de la largeur de l'écran
 */
export const scaleWidth = (size: number): number => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Scale une valeur en fonction de la hauteur de l'écran
 */
export const scaleHeight = (size: number): number => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

/**
 * Scale une taille de police
 */
export const scaleFont = (size: number): number => {
  const scaled = scaleHeight(size);
  return Math.round(PixelRatio.roundToNearestPixel(scaled));
};

/**
 * Récupère les dimensions de l'écran
 */
export const getScreenDimensions = () => ({
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
});

/**
 * Vérifie si l'écran est petit
 */
export const isSmallScreen = (): boolean => SCREEN_WIDTH < BREAKPOINTS.medium;

/**
 * Vérifie si l'écran est moyen
 */
export const isMediumScreen = (): boolean => 
  SCREEN_WIDTH >= BREAKPOINTS.medium && SCREEN_WIDTH < BREAKPOINTS.large;

/**
 * Vérifie si l'écran est grand
 */
export const isLargeScreen = (): boolean => SCREEN_WIDTH >= BREAKPOINTS.large;

/**
 * Retourne une valeur responsive selon la taille d'écran
 */
export const responsive = <T,>(small: T, medium?: T, large?: T): T => {
  if (isLargeScreen() && large !== undefined) return large;
  if (isMediumScreen() && medium !== undefined) return medium;
  return small;
};

// Espacements standardisés
export const SPACING = {
  xs: scaleWidth(4),
  sm: scaleWidth(8),
  md: scaleWidth(16),
  lg: scaleWidth(24),
  xl: scaleWidth(32),
  xxl: scaleWidth(48),
};

// Tailles de police standardisées
export const FONT_SIZES = {
  xs: scaleFont(10),
  sm: scaleFont(12),
  md: scaleFont(14),
  lg: scaleFont(16),
  xl: scaleFont(20),
  xxl: scaleFont(24),
  xxxl: scaleFont(32),
};

// Border radius standardisés
export const RADIUS = {
  sm: scaleWidth(4),
  md: scaleWidth(8),
  lg: scaleWidth(12),
  xl: scaleWidth(16),
  round: scaleWidth(999),
};