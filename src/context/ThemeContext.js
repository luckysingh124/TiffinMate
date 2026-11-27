'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

// The inline script in app/layout.js sets the `dark` class before first paint (no flash).
// State starts as 'light' so server HTML and the first client render match, then syncs from storage.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tiffin-theme');
      if (saved === 'dark' || saved === 'light') setTheme(saved);
    } catch {
      // fall through to the default: light-first, the system preference is ignored until the user toggles
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('tiffin-theme', theme);
    } catch {
      // not critical
    }
  }, [theme, ready]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
