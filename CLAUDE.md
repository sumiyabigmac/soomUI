# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Property management portal (soomUI / onlo_book_user) built with Create React App. JavaScript/JSX only — no TypeScript. The backend API is expected at `http://localhost:5001/api` (hardcoded in `src/utils/index.js`).

## Commands

- `npm start` — Dev server on port 3000 with hot reload
- `npm run build` — Production build to `/build`
- `npm test` — Jest test runner (React Testing Library)

## Architecture

### State Management: Context + useReducer

Global state lives in `src/context/`:
- **`state/index.js`** — `GlobalProvider` wraps the app, exposes `GlobalContext` with auth state, API methods (`context.request()`), and setters
- **`reducer/index.js`** — handles actions: `login`, `request_*`/`response_*`/`error_*`, `auth`, `notification`
- **`fetch/index.js`** — `_request()` handles HTTP calls with Bearer token auth, FormData for file uploads, and auto-logout on 401

### Routing

Routes are defined in `src/data/index.js` as a `MENUS` array. Each entry has `{ label, path, component, atHeader, requireAuth }`. The `App` container (`src/containers/App/`) maps these to react-router-dom v7 routes. `PrivateRoute` gates access behind `context.islogin && context._auth`.

### Component Structure

- **`src/containers/`** — Page-level components (Home, Project, Admin, Contact, About). Most are stubs. Each receives `context`, `messageApi`, `modalApi`, `isMobile` as props.
- **`src/components/`** — Reusable UI:
  - `AntdTable` — Ant Design Table wrapper
  - `Controls/CInput` — Multi-type input (text, select, date, number, price, percent, switch)
  - `Controls/CUpload` — File upload with image/pdf validation
  - `Search` — Dynamic form builder from a `controls` array config
  - `Formatter` — Table cell renderers (images, price, date, status tags, action buttons)
  - `Header` — Responsive nav with Drawer on mobile (<1024px)

### Styling

Tailwind CSS 3 (JIT) + Ant Design 5. Primary color: `#f1641e`. Global Ant Design overrides in `src/index.css`.

### Internationalization

i18next with HTTP backend loading from `public/locales/{lng}/translation.json`. Supports `en` and `es`. Default context language is `mn` (Mongolian) — some UI strings are hardcoded in Mongolian rather than using i18n keys.

### Auth Flow

Token-based: credentials → API → token stored in `localStorage.token`, user object in `localStorage.auth`. On 401, auto-clears and sets `islogin: false`.

## Known Issues

- API base URL is hardcoded (no .env configuration)
- localStorage key inconsistency: sets `token` but some code checks `access_token`
- Many UI strings hardcoded in Mongolian instead of going through i18n
