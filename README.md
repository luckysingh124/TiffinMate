# TiffinMate: Monthly Tiffin Subscription for Students

## 1. Introduction

TiffinMate is a web application where students subscribe to a monthly tiffin (meal) plan from local home kitchens. This is a college project; all names, contact details and testimonials are fictional.

## 2. Features

- Browse veg and non-veg plans, filter them, and compare them in a table
- Weekly menu page
- User sign-up / login and a personal dashboard
- Subscribe to a plan and skip days when away
- Admin login (demo)
- Contact form with validation and FAQ
- Light and dark mode, responsive layout
- Toast notifications

## 3. Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19, Next.js 15 (App Router) |
| State | Redux Toolkit |
| Routing | Next.js file-based routing (`src/app`) |
| HTTP | axios (loads `public/data/*.json` from `/data`) |
| Styling | Tailwind CSS v4 |
| Notifications | react-toastify |
| Theme | React Context (`ThemeContext`) |

## 4. Folder Structure

```
public/data/     plans.json, menu.json (catalog data)
src/app/         Routes: layout.js, globals.css, and one folder per URL with its page.js (Home is app/Home/page.js; / re-exports it)
src/components/  Navbar, Footer, PlanCard, AppShell, AuthForm, StoreProvider, RequireAuth/Admin
src/context/     ThemeContext (dark mode)
src/lib/         subscription logic and tests
src/store/       Redux slices (auth, catalog, subscription, ...)
```

## 5. Setup

```bash
npm install     # install dependencies
npm run dev     # start the dev server on http://localhost:5180
npm test        # run unit tests
npm run build   # production build
npm start       # serve the production build
```

## 6. Demo Admin Login

- Email: `admin@tiffinmate.in`
- Password: `admin123`

## 7. Data Storage

There is no backend. Users, subscriptions and contact messages (`tiffin-messages`) are stored in the browser's **localStorage**; plans and menu are read from static JSON files. Clearing browser data resets the app.

## 8. Migration notes (Vite → Next.js)

- `react-router` routes became folders in `src/app`, each with its UI in `page.js`; `/subscribe/:planId` is `src/app/subscribe/[planId]`.
- `Link`/`NavLink`/`useNavigate`/`useParams` now come from `next/link` and `next/navigation`. The login redirect target moved from router state to `/login?from=...`.
- All state still lives in the browser, so pages are client components. The Redux store is created per provider and read from localStorage after mount (an `app/hydrate` action); `RequireAuth`/`RequireAdmin` wait for that before redirecting.
- The dark-mode class is set by a tiny inline script in `layout.jsx` to avoid a flash on load.
