/**
 * storage.js
 * Handles persistent user preferences and favorite cities in Local Storage.
 */

const STORAGE_KEY = 'weatherDashboardPreferences';

const DEFAULT_PREFERENCES = {
  defaultCity: 'Visakhapatnam',
  units: 'metric', // 'metric' (°C, m/s) or 'imperial' (°F, mph)
  theme: 'light',  // 'light' or 'dark'
  favorites: ['Visakhapatnam', 'London', 'Tokyo', 'New York']
};

/**
 * Load saved preferences from Local Storage with safe fallback.
 * @returns {Object} User preferences object
 */
export function loadUserPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [...DEFAULT_PREFERENCES.favorites]
    };
  } catch (error) {
    console.warn('Failed to parse preferences from Local Storage, resetting to defaults:', error);
    return { ...DEFAULT_PREFERENCES };
  }
}

/**
 * Save updated user preferences to Local Storage.
 * @param {Object} prefs
 */
export function saveUserPreferences(prefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch (error) {
    console.error('Unable to save preferences to Local Storage:', error);
  }
}

/**
 * Toggle a city inside the user's saved favorites list.
 * @param {string} cityName
 * @returns {Object} Updated preferences
 */
export function toggleFavoriteCity(cityName) {
  const prefs = loadUserPreferences();
  const normalized = cityName.trim();
  const exists = prefs.favorites.some((c) => c.toLowerCase() === normalized.toLowerCase());

  if (exists) {
    prefs.favorites = prefs.favorites.filter((c) => c.toLowerCase() !== normalized.toLowerCase());
  } else {
    prefs.favorites = [normalized, ...prefs.favorites].slice(0, 8);
  }

  saveUserPreferences(prefs);
  return prefs;
}