/**
 * api.js
 * Handles REST API integration with OpenWeatherMap (Current Weather & 5-Day Forecast)
 * plus automatic intelligent fallback data when using a placeholder API key.
 */

// Replace with your active OpenWeatherMap API key (https://openweathermap.org/api)
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const ICON_MAP = {
  '01d': '☀️', '01n': '🌙',
  '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️',
  '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '❄️', '13n': '❄️',
  '50d': '🌫️', '50n': '🌫️'
};

export function mapWeatherIcon(iconCode) {
  return ICON_MAP[iconCode] || '🌤️';
}

/**
 * Fetch current weather and 5-day forecast concurrently using Promise.all.
 * @param {string} city
 * @param {string} units ('metric' | 'imperial')
 */
export async function fetchWeatherBundle(city, units = 'metric') {
  const trimmedCity = city.trim();
  if (!trimmedCity) {
    throw new Error('Please enter a valid city name.');
  }

  // If user has not yet inserted a personal OpenWeatherMap API key, serve realistic simulated data
  if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
    await new Promise((resolve) => setTimeout(resolve, 350)); // Simulate network latency
    return buildSimulatedWeather(trimmedCity, units);
  }

  const weatherUrl = `${BASE_URL}/weather?q=${encodeURIComponent(trimmedCity)}&appid=${API_KEY}&units=${units}`;
  const forecastUrl = `${BASE_URL}/forecast?q=${encodeURIComponent(trimmedCity)}&appid=${API_KEY}&units=${units}`;

  const [weatherRes, forecastRes] = await Promise.all([
    fetch(weatherUrl),
    fetch(forecastUrl)
  ]);

  if (!weatherRes.ok) {
    if (weatherRes.status === 404) throw new Error(`City "${trimmedCity}" not found. Check spelling and try again.`);
    if (weatherRes.status === 401) throw new Error('Invalid OpenWeatherMap API key. Update API_KEY in js/api.js.');
    throw new Error(`Weather service error (HTTP ${weatherRes.status}).`);
  }

  const weatherData = await weatherRes.json();
  const forecastData = forecastRes.ok ? await forecastRes.json() : { list: [] };

  return normalizeOpenWeatherResponse(weatherData, forecastData, false);
}

/**
 * Fetch weather by geographic coordinates (Geolocation API).
 */
export async function fetchWeatherByCoords(lat, lon, units = 'metric') {
  if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return buildSimulatedWeather(`Lat ${lat.toFixed(2)}, Lon ${lon.toFixed(2)}`, units);
  }

  const weatherUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`;
  const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`;

  const [weatherRes, forecastRes] = await Promise.all([
    fetch(weatherUrl),
    fetch(forecastUrl)
  ]);

  if (!weatherRes.ok) {
    throw new Error('Unable to retrieve weather for your current coordinates.');
  }

  const weatherData = await weatherRes.json();
  const forecastData = await forecastRes.json();
  return normalizeOpenWeatherResponse(weatherData, forecastData, false);
}

/**
 * Normalize OpenWeatherMap JSON payloads into clean UI view models.
 */
function normalizeOpenWeatherResponse(currentRaw, forecastRaw, isSimulated) {
  // Filter 3-hour forecast intervals to 1 snapshot per day (around 12:00 PM)
  const dailyMap = new Map();
  for (const item of forecastRaw.list || []) {
    const dateKey = item.dt_txt.split(' ')[0];
    if (!dailyMap.has(dateKey) || item.dt_txt.includes('12:00:00')) {
      dailyMap.set(dateKey, {
        date: new Date(item.dt * 1000),
        tempMax: Math.round(item.main.temp_max),
        tempMin: Math.round(item.main.temp_min),
        description: item.weather[0].description,
        icon: mapWeatherIcon(item.weather[0].icon)
      });
    }
  }

  const forecast = Array.from(dailyMap.values()).slice(0, 5);

  return {
    isSimulated,
    city: currentRaw.name,
    country: currentRaw.sys?.country || '',
    temperature: Math.round(currentRaw.main.temp),
    feelsLike: Math.round(currentRaw.main.feels_like),
    humidity: currentRaw.main.humidity,
    pressure: currentRaw.main.pressure,
    windSpeed: currentRaw.wind.speed,
    description: currentRaw.weather[0].description,
    icon: mapWeatherIcon(currentRaw.weather[0].icon),
    forecast
  };
}

/**
 * Deterministic fallback generator so the dashboard works out-of-the-box before adding an API key.
 */
function buildSimulatedWeather(cityInput, units) {
  const presets = {
    visakhapatnam: { city: 'Visakhapatnam', country: 'IN', tempC: 29, feelsC: 32, humidity: 74, pressure: 1011, windMs: 4.6, desc: 'scattered clouds', icon: '⛅' },
    london: { city: 'London', country: 'GB', tempC: 11, feelsC: 9, humidity: 81, pressure: 1016, windMs: 5.2, desc: 'light rain', icon: '🌦️' },
    tokyo: { city: 'Tokyo', country: 'JP', tempC: 14, feelsC: 13, humidity: 58, pressure: 1020, windMs: 3.4, desc: 'clear sky', icon: '☀️' },
    'new york': { city: 'New York', country: 'US', tempC: 8, feelsC: 5, humidity: 62, pressure: 1018, windMs: 6.1, desc: 'few clouds', icon: '🌤️' }
  };

  const key = cityInput.toLowerCase();
  if (key === 'invalidcity123' || key === 'unknown') {
    throw new Error(`City "${cityInput}" not found. Please verify the city name.`);
  }

  const hash = Array.from(key).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const base = presets[key] || {
    city: cityInput.replace(/\b\w/g, (l) => l.toUpperCase()),
    country: 'GL',
    tempC: 16 + (hash % 15),
    feelsC: 15 + (hash % 16),
    humidity: 50 + (hash % 35),
    pressure: 1008 + (hash % 15),
    windMs: Number((2.2 + (hash % 5)).toFixed(1)),
    desc: ['clear sky', 'partly cloudy', 'light breeze', 'scattered clouds'][hash % 4],
    icon: ['☀️', '⛅', '🌤️', '☁️'][hash % 4]
  };

  const toUnitTemp = (c) => (units === 'imperial' ? Math.round((c * 9) / 5 + 32) : Math.round(c));
  const toUnitWind = (ms) => (units === 'imperial' ? Number((ms * 2.237).toFixed(1)) : ms);

  const forecastIcons = ['☀️', '⛅', '🌦️', '🌤️', '☀️'];
  const forecastDescs = ['clear sky', 'partly cloudy', 'passing showers', 'sunny intervals', 'clear sky'];
  const forecast = Array.from({ length: 5 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() + idx + 1);
    const delta = ((hash + idx) % 5) - 2;
    return {
      date: d,
      tempMax: toUnitTemp(base.tempC + delta + 2),
      tempMin: toUnitTemp(base.tempC + delta - 3),
      description: forecastDescs[(hash + idx) % forecastDescs.length],
      icon: forecastIcons[(hash + idx) % forecastIcons.length]
    };
  });

  return {
    isSimulated: true,
    city: base.city,
    country: base.country,
    temperature: toUnitTemp(base.tempC),
    feelsLike: toUnitTemp(base.feelsC),
    humidity: base.humidity,
    pressure: base.pressure,
    windSpeed: toUnitWind(base.windMs),
    description: base.desc,
    icon: base.icon,
    forecast
  };
}