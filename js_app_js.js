/**
 * app.js
 * Main UI controller: wires DOM events, debounced search suggestions,
 * async weather fetching, unit/theme switching, and Local Storage state.
 */

import { fetchWeatherBundle, fetchWeatherByCoords } from './api.js';
import { loadUserPreferences, saveUserPreferences, toggleFavoriteCity } from './storage.js';

const POPULAR_CITIES = [
  'Visakhapatnam', 'Hyderabad', 'Bengaluru', 'Mumbai', 'New Delhi',
  'London', 'Tokyo', 'New York', 'Singapore', 'Sydney', 'Paris', 'Toronto'
];

let state = {
  prefs: loadUserPreferences(),
  currentCity: '',
  lastWeather: null
};

// DOM References
const els = {
  searchForm: document.getElementById('search-form'),
  cityInput: document.getElementById('city-input'),
  suggestionsList: document.getElementById('suggestions-list'),
  favoritesList: document.getElementById('favorites-list'),
  favToggleBtn: document.getElementById('fav-toggle-btn'),
  unitToggle: document.getElementById('unit-toggle'),
  themeToggle: document.getElementById('theme-toggle'),
  geoBtn: document.getElementById('geo-btn'),
  retryBtn: document.getElementById('retry-btn'),
  loading: document.getElementById('loading-indicator'),
  errorBanner: document.getElementById('error-banner'),
  errorMsg: document.getElementById('error-message'),
  cityName: document.getElementById('city-name'),
  currentDate: document.getElementById('current-date'),
  apiModeBadge: document.getElementById('api-mode-badge'),
  weatherIcon: document.getElementById('weather-icon'),
  currentTemp: document.getElementById('current-temp'),
  weatherDesc: document.getElementById('weather-desc'),
  feelsLike: document.getElementById('feels-like'),
  humidity: document.getElementById('humidity'),
  windSpeed: document.getElementById('wind-speed'),
  pressure: document.getElementById('pressure'),
  forecastGrid: document.getElementById('forecast-grid'),
  lastUpdated: document.getElementById('last-updated')
};

/**
 * Utility: Debounce rapid user input events.
 */
function debounce(fn, delay = 250) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  els.themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  els.themeToggle.setAttribute('aria-pressed', String(isDark));
}

function updateUnitButton() {
  const isMetric = state.prefs.units === 'metric';
  els.unitToggle.textContent = isMetric ? '°C (Metric)' : '°F (Imperial)';
}

function setLoading(isLoading) {
  els.loading.hidden = !isLoading;
  if (isLoading) els.errorBanner.hidden = true;
}

function showError(message) {
  els.errorMsg.textContent = message;
  els.errorBanner.hidden = false;
}

function renderFavorites() {
  els.favoritesList.innerHTML = '';
  state.prefs.favorites.forEach((city) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fav-chip';
    btn.textContent = city;
    btn.addEventListener('click', () => loadCityWeather(city));
    els.favoritesList.appendChild(btn);
  });
}

function updateFavoriteButtonState(city) {
  const isSaved = state.prefs.favorites.some((c) => c.toLowerCase() === city.toLowerCase());
  els.favToggleBtn.setAttribute('aria-pressed', String(isSaved));
  els.favToggleBtn.textContent = isSaved ? '★ Saved' : '☆ Save';
}

function renderWeather(data) {
  state.lastWeather = data;
  state.currentCity = data.city;

  const tempUnit = state.prefs.units === 'metric' ? '°C' : '°F';
  const windUnit = state.prefs.units === 'metric' ? 'm/s' : 'mph';

  els.cityName.textContent = data.country ? `${data.city}, ${data.country}` : data.city;
  els.currentDate.textContent = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  els.apiModeBadge.textContent = data.isSimulated
    ? 'Demo Mode (Add OpenWeatherMap Key in js/api.js for Live Feed)'
    : 'Live OpenWeatherMap API';

  els.weatherIcon.textContent = data.icon;
  els.currentTemp.textContent = `${data.temperature}${tempUnit}`;
  els.weatherDesc.textContent = data.description;
  els.feelsLike.textContent = `${data.feelsLike}${tempUnit}`;
  els.humidity.textContent = `${data.humidity}%`;
  els.windSpeed.textContent = `${data.windSpeed} ${windUnit}`;
  els.pressure.textContent = `${data.pressure} hPa`;

  updateFavoriteButtonState(data.city);

  // Render 5-Day Forecast Cards
  els.forecastGrid.innerHTML = '';
  data.forecast.forEach((day) => {
    const card = document.createElement('article');
    card.className = 'forecast-card';

    const dayName = day.date.toLocaleDateString(undefined, { weekday: 'short' });
    const dateLabel = day.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

    card.innerHTML = `
      <p class="forecast-card__day">${dayName}</p>
      <p class="forecast-card__date">${dateLabel}</p>
      <div class="forecast-card__icon" aria-hidden="true">${day.icon}</div>
      <p class="forecast-card__temps">
        <span>${day.tempMax}°</span>
        <span class="forecast-card__min">${day.tempMin}°</span>
      </p>
      <p class="forecast-card__desc">${day.description}</p>
    `;
    els.forecastGrid.appendChild(card);
  });

  els.lastUpdated.textContent = `Updated at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

async function loadCityWeather(city) {
  setLoading(true);
  els.suggestionsList.hidden = true;
  try {
    const bundle = await fetchWeatherBundle(city, state.prefs.units);
    renderWeather(bundle);
    state.prefs.defaultCity = bundle.city;
    saveUserPreferences(state.prefs);
  } catch (err) {
    showError(err.message || 'Failed to fetch weather data.');
  } finally {
    setLoading(false);
  }
}

function handleDebouncedSuggestions() {
  const query = els.cityInput.value.trim().toLowerCase();
  if (!query) {
    els.suggestionsList.hidden = true;
    return;
  }

  const matches = POPULAR_CITIES.filter((c) => c.toLowerCase().includes(query));
  if (matches.length === 0) {
    els.suggestionsList.hidden = true;
    return;
  }

  els.suggestionsList.innerHTML = '';
  matches.forEach((city) => {
    const li = document.createElement('li');
    li.className = 'suggestions__item';
    li.setAttribute('role', 'option');
    li.tabIndex = 0;
    li.textContent = city;
    li.addEventListener('click', () => {
      els.cityInput.value = city;
      els.suggestionsList.hidden = true;
      loadCityWeather(city);
    });
    els.suggestionsList.appendChild(li);
  });
  els.suggestionsList.hidden = false;
}

function bindEvents() {
  els.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loadCityWeather(els.cityInput.value);
  });

  els.cityInput.addEventListener('input', debounce(handleDebouncedSuggestions, 220));

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-form__input-wrap')) {
      els.suggestionsList.hidden = true;
    }
  });

  els.favToggleBtn.addEventListener('click', () => {
    if (!state.currentCity) return;
    state.prefs = toggleFavoriteCity(state.currentCity);
    renderFavorites();
    updateFavoriteButtonState(state.currentCity);
  });

  els.unitToggle.addEventListener('click', () => {
    state.prefs.units = state.prefs.units === 'metric' ? 'imperial' : 'metric';
    saveUserPreferences(state.prefs);
    updateUnitButton();
    if (state.currentCity) {
      loadCityWeather(state.currentCity);
    }
  });

  els.themeToggle.addEventListener('click', () => {
    state.prefs.theme = state.prefs.theme === 'dark' ? 'light' : 'dark';
    saveUserPreferences(state.prefs);
    applyTheme(state.prefs.theme);
  });

  els.geoBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      showError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const bundle = await fetchWeatherByCoords(
            pos.coords.latitude,
            pos.coords.longitude,
            state.prefs.units
          );
          renderWeather(bundle);
        } catch (err) {
          showError(err.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        showError('Location permission denied. Please search for your city manually.');
      }
    );
  });

  els.retryBtn.addEventListener('click', () => {
    loadCityWeather(state.currentCity || state.prefs.defaultCity);
  });
}

// Bootstrap Application
(function init() {
  applyTheme(state.prefs.theme);
  updateUnitButton();
  renderFavorites();
  bindEvents();
  loadCityWeather(state.prefs.defaultCity);
})();