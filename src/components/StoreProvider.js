'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { HYDRATE, makeStore, persist, readSavedState } from '../store';

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) storeRef.current = makeStore();

  useEffect(() => {
    const store = storeRef.current;
    // Read localStorage after mount so server HTML and the first client render match.
    store.dispatch({ type: HYDRATE, payload: readSavedState() });
    // Only start persisting once hydrated, or the empty initial state would overwrite saved data.
    return store.subscribe(() => {
      const state = store.getState();
      if (state.hydrated) persist(state);
    });
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
