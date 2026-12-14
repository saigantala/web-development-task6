/* ==========================================================================
   CSS Custom Properties (Light & Dark Themes)
   ========================================================================== */
:root {
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --accent: #0ea5e9;
  --bg-page: #f1f5f9;
  --bg-surface: #ffffff;
  --bg-subtle: #e2e8f0;
  --text-main: #0f172a;
  --text-muted: #475569;
  --border: #cbd5e1;
  --danger-bg: #fee2e2;
  --danger-text: #991b1b;
  --danger-border: #fca5a5;
  --shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  --radius-md: 0.875rem;
  --radius-sm: 0.5rem;
  --transition: 220ms ease;
}

[data-theme="dark"] {
  --primary: #3b82f6;
  --primary-hover: #60a5fa;
  --accent: #38bdf8;
  --bg-page: #0b1120;
  --bg-surface: #1e293b;
  --bg-subtle: #334155;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --border: #334155;
  --danger-bg: #450a0a;
  --danger-text: #fecaca;
  --danger-border: #991b1b;
  --shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
}

/* ==========================================================================
   Base & Accessibility
   ========================================================================== */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body.page {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg-page);
  color: var(--text-main);
  line-height: 1.55;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: background-color var(--transition), color var(--transition);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: 1rem;
  background: var(--primary);
  color: #ffffff;
  padding: 0.6rem 1rem;
  border-radius: var(--radius-sm);
  z-index: 1000;
  text-decoration: none;
  font-weight: 600;
}

.skip-link:focus {
  top: 1rem;
}

:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.container {
  width: min(100% - 2rem, 1120px);
  margin-inline: auto;
}

/* ==========================================================================
   Header
   ========================================================================== */
.header {
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 50;
}

.header__container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header__logo {
  font-size: 2rem;
}

.header__title {
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.2;
}

.header__subtitle {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.header__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

/* ==========================================================================
   Buttons & Cards
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.6rem 1.05rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--transition), transform 140ms ease;
}

.btn:active {
  transform: scale(0.98);
}

.btn--primary {
  background-color: var(--primary);
  color: #ffffff;
}

.btn--primary:hover {
  background-color: var(--primary-hover);
}

.btn--secondary {
  background-color: var(--bg-page);
  color: var(--text-main);
  border-color: var(--border);
}

.btn--secondary:hover {
  border-color: var(--primary);
}

.btn--small {
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  background-color: var(--bg-surface);
  color: var(--text-main);
  border-color: var(--border);
}

.card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  box-shadow: var(--shadow);
}

.main-layout {
  flex: 1;
  display: grid;
  gap: 1.5rem;
  padding-block: 1.75rem 3rem;
}

/* ==========================================================================
   Search & Favorites
   ========================================================================== */
.search-form {
  display: flex;
  gap: 0.75rem;
}

.search-form__input-wrap {
  position: relative;
  flex: 1;
}

.search-form__input {
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background-color: var(--bg-page);
  color: var(--text-main);
  font-family: inherit;
  font-size: 1rem;
}

.suggestions {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow);
  list-style: none;
  z-index: 30;
  max-height: 220px;
  overflow-y: auto;
}

.suggestions__item {
  padding: 0.65rem 1rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  font-size: 0.92rem;
}

.suggestions__item:hover,
.suggestions__item:focus {
  background-color: var(--bg-subtle);
}

.search-panel__hint {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-top: 0.6rem;
}

.favorites-bar {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
}

.favorites-bar__label {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
}

.favorites-bar__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.fav-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background-color: var(--bg-page);
  color: var(--text-main);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.fav-chip:hover {
  border-color: var(--primary);
  color: var(--primary);
}

/* ==========================================================================
   Status Banners (Loading & Error)
   ========================================================================== */
.status-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.25rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.95rem;
}

.status-banner[hidden] {
  display: none;
}

.status-banner--loading {
  justify-content: flex-start;
  background-color: var(--bg-surface);
  border: 1px solid var(--primary);
  color: var(--primary);
}

.status-banner--error {
  background-color: var(--danger-bg);
  border: 1px solid var(--danger-border);
  color: var(--danger-text);
}

.spinner {
  width: 1.15rem;
  height: 1.15rem;
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ==========================================================================
   Current Weather Display
   ========================================================================== */
.current-card__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.current-card__title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.current-card__city {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
}

.fav-btn {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background-color: var(--bg-page);
  color: var(--text-main);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.fav-btn[aria-pressed="true"] {
  background-color: #fef3c7;
  border-color: #f59e0b;
  color: #92400e;
}

.current-card__date {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-top: 0.25rem;
}

.badge {
  display: inline-block;
  margin-top: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background-color: rgba(37, 99, 235, 0.12);
  color: var(--primary);
}

.current-card__temp-group {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.current-card__icon {
  font-size: 3.5rem;
  line-height: 1;
}

.current-card__temp {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1;
}

.current-card__desc {
  text-transform: capitalize;
  color: var(--text-muted);
  font-weight: 600;
  margin-top: 0.25rem;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.metric-box {
  background-color: var(--bg-page);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 1rem;
}

.metric-box__label {
  display: block;
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-bottom: 0.25rem;
}

.metric-box__value {
  font-size: 1.25rem;
  font-weight: 800;
}

/* ==========================================================================
   5-Day Forecast Grid
   ========================================================================== */
.forecast-section__header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 1.3rem;
  font-weight: 800;
}

.forecast-section__updated {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.forecast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.forecast-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  text-align: center;
  box-shadow: var(--shadow);
  transition: transform var(--transition);
}

.forecast-card:hover {
  transform: translateY(-4px);
}

.forecast-card__day {
  font-weight: 800;
  font-size: 1rem;
}

.forecast-card__date {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 0.6rem;
}

.forecast-card__icon {
  font-size: 2.25rem;
  margin-block: 0.4rem;
}

.forecast-card__temps {
  font-size: 1.15rem;
  font-weight: 800;
  margin-top: 0.4rem;
}

.forecast-card__min {
  color: var(--text-muted);
  font-weight: 600;
  margin-left: 0.35rem;
}

.forecast-card__desc {
  font-size: 0.85rem;
  color: var(--text-muted);
  text-transform: capitalize;
  margin-top: 0.3rem;
}

/* ==========================================================================
   Footer
   ========================================================================== */
.footer {
  background-color: var(--bg-surface);
  border-top: 1px solid var(--border);
  padding: 1.25rem 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.footer__container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
}

@media (max-width: 600px) {
  .search-form {
    flex-direction: column;
  }
}