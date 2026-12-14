# Week 6: Weather Dashboard Application

## Project Overview
**SkyPulse Weather** is a responsive, accessible meteorological dashboard built with modern ES6+ JavaScript modules, `async/await` REST API consumption, and persistent browser Local Storage.

**Goals & Objectives:**
- Consume real-time current weather and 5-day forecast data asynchronously using `fetch()` and `async/await`.
- Provide instant city search with debounced autocomplete suggestions, saved favorite cities, and browser Geolocation detection.
- Persist user preferences (`defaultCity`, `units`, `theme`, `favorites`) across browser sessions via `localStorage`.
- Handle network latency, invalid city queries (`HTTP 404`), and permission denials gracefully with accessible loading spinners and error alert banners[cite: 14].

---

## Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/saigantala/web-development-task-6.git](https://github.com/saigantala/web-development-task-6.git)
   cd web-development-task-6![Uploading Screenshot 2026-12-15 000506.png…]()
