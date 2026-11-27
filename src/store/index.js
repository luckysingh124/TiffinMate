import { combineReducers, configureStore } from '@reduxjs/toolkit';
import auth, { ADMIN } from './authSlice';
import subscription from './subscriptionSlice';
import catalog from './catalogSlice';
import feedback from './feedbackSlice';
import notifications from './notificationsSlice';
import messages from './messagesSlice';

export const STORAGE_KEY = 'tiffin-state';
export const HYDRATE = 'app/hydrate';

// `hydrated` is false on the server and during the first client render. It flips to true once
// localStorage has been read, so guards (RequireAuth/RequireAdmin) never act on an empty store.
const hydrated = (state = false, action) => (action.type === HYDRATE ? true : state);

const rootReducer = combineReducers({ auth, subscription, catalog, feedback, notifications, messages, hydrated });

// Hydration wrapper: merges the saved state in once, then lets the normal reducers run.
const reducer = (state, action) => {
  if (action.type === HYDRATE && state) {
    const saved = action.payload;
    if (!saved) return rootReducer(state, action);
    return rootReducer(
      {
        ...state,
        ...saved,
        // Saved auth may predate the seeded admin, so always put it back.
        auth: { ...state.auth, ...saved.auth, users: { ...saved.auth?.users, [ADMIN.email]: ADMIN } },
        // Plans and menu are refetched each visit; only admin overrides are persisted for the catalog.
        catalog: { ...state.catalog, overrides: saved.catalog?.overrides ?? {} },
      },
      action,
    );
  }
  return rootReducer(state, action);
};

// A new store per provider instance (never a shared module singleton), as Next.js recommends.
export function makeStore() {
  return configureStore({ reducer });
}

export function readSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? undefined;
  } catch {
    return undefined;
  }
}

export function persist(state) {
  const { catalog, hydrated: _h, ...rest } = state;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...rest, catalog: { overrides: catalog.overrides } }));
  } catch {
    // storage full or blocked: keep running in memory
  }
}

export const selectHydrated = (state) => state.hydrated;
