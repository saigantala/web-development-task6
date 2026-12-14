# Week 6: Weather Dashboard Application

## Project Overview
**SkyPulse Weather** is a responsive, accessible meteorological dashboard built with modern ES6+ JavaScript modules, `async/await` REST API consumption, and persistent browser Local Storage.

**Goals & Objectives:**
- Consume real-time current weather and 5-day forecast data asynchronously using `fetch()` and `async/await`.
- Provide instant city search with debounced autocomplete suggestions, saved favorite cities, and browser Geolocation detection.
- Persist user preferences (`defaultCity`, `units`, `theme`, `favorites`) across browser sessions via `localStorage`.
- Handle network latency, invalid city queries (`HTTP 404`), and permission denials gracefully with accessible loading spinners and error alert banners.

---

## Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone https://github.com/saigantala/web-development-task-6.git
   cd web-development-task-6
   ```
2. **Configure OpenWeatherMap API Key (Optional for Live Feed):**
   - Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api).
   - Open `js/api.js` and replace `'YOUR_OPENWEATHERMAP_API_KEY'` with your key.
   - *Note:* If left as placeholder, the app automatically runs in **Demo Mode** with realistic weather and 5-day forecast data so you can test every feature immediately.
3. **Run via Local Development Server (Required for ES Modules):**
   - Open the folder in VS Code and click **Go Live** (Live Server), **or** run:
     ```bash
     python3 -m http.server 8080
     ```
   - Navigate to `http://localhost:8080`.

---

## Code Structure
```text
web-development-task-6/
├── index.html            # Semantic HTML5 layout with ARIA live regions & module script
├── css/
│   └── styles.css        # Responsive CSS Grid/Flexbox layout & Light/Dark custom properties
├── js/
│   ├── app.js            # Main UI controller, event listeners, debounced search & DOM rendering
│   ├── api.js            # Async REST API client (Promise.all, error mapping & fallback engine)
│   └── storage.js        # Local Storage abstraction for user preferences & favorite cities
├── screenshots/          # Application screenshots for documentation
└── README.md             # Project, API, architecture, and testing documentation
```

---

## API Documentation

### 1. Current Weather Endpoint
- **Method & URL:** `GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units={units}`
- **Query Parameters:**
  - `q`: City name (e.g., `Visakhapatnam`, `London`)
  - `appid`: OpenWeatherMap API key
  - `units`: `metric` (°C, m/s) or `imperial` (°F, mph)
- **Sample JSON Response:**
  ```json
  {
    "name": "Visakhapatnam",
    "sys": { "country": "IN" },
    "main": { "temp": 29.4, "feels_like": 32.1, "humidity": 74, "pressure": 1011 },
    "wind": { "speed": 4.6 },
    "weather": [{ "description": "scattered clouds", "icon": "03d" }]
  }
  ```

### 2. 5-Day / 3-Hour Forecast Endpoint
- **Method & URL:** `GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units={units}`
- **Data Transformation:** The client filters the 40 three-hour intervals (`list[]`) into 5 daily noon (`12:00:00`) summaries using a `Map` keyed by `YYYY-MM-DD`.

---

## Technical Details
- **Concurrent Fetching (`Promise.all`):** `fetchWeatherBundle()` dispatches current weather and 5-day forecast requests simultaneously, cutting total network wait time in half compared to sequential `await` calls.
- **Debounced Autocomplete:** `debounce(fn, 220)` prevents excessive DOM filtering while typing in the city search box.
- **State Persistence (`storage.js`):** Preferences are serialized via `JSON.stringify()` under the `weatherDashboardPreferences` key and restored on initial page load inside `init()`.
- **Accessibility:** Uses `role="status"` with `aria-live="polite"` for loading updates, `role="alert"` for error banners, and `:focus-visible` outlines for keyboard users.

---

## Visual Documentation
Save screenshots in `screenshots/` before pushing to GitHub:
- `screenshots/dashboard-light.png` — Current weather & 5-day forecast (Light Mode)
- `screenshots/dashboard-dark.png` — Dark theme & saved favorite cities bar
- `screenshots/error-handling.png` — Invalid city search error alert banner
- `screenshots/devtools-network.png` — Chrome DevTools Network & Local Storage inspection

---

## Testing Evidence

| Test Case | Input / Action | Expected Behavior | Result |
| :--- | :--- | :--- | :--- |
| **TC-01: Valid City Search** | Search `"Tokyo"` | Displays current temperature, humidity, wind, pressure, and 5-day forecast cards. | Pass |
| **TC-02: Error Handling** | Search `"invalidcity123"` | Displays accessible `role="alert"` error banner with working Retry button. | Pass |
| **TC-03: Unit Conversion** | Click `°C (Metric)` toggle | Switches all temperatures (`°C` ↔ `°F`) and wind speeds (`m/s` ↔ `mph`) and saves to `localStorage`. | Pass |
| **TC-04: Favorites Persistence** | Click `☆ Save` + reload page | City appears in Saved Cities bar and persists after browser refresh. | Pass |
| **TC-05: Theme Persistence** | Toggle Dark Mode + reload | `data-theme="dark"` remains active from `weatherDashboardPreferences`. | Pass |