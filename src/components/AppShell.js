'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { fetchCatalog } from '../store/catalogSlice';
import { selectHydrated } from '../store';
import { useTheme } from '../context/ThemeContext';
import Navbar from './Navbar';
import Footer from './Footer';
import { SkeletonGrid } from './PlanCard';

// Replaces App.js: page chrome plus the catalog loading / error gate. Routing is handled by the app/ directory.
export default function AppShell({ children }) {
  const dispatch = useDispatch();
  const hydrated = useSelector(selectHydrated);
  const status = useSelector((s) => s.catalog.status);
  const { theme } = useTheme();

  // Wait for localStorage hydration first so admin overrides are in the store before the catalog resolves.
  useEffect(() => {
    if (hydrated && status === 'idle') dispatch(fetchCatalog());
  }, [hydrated, status, dispatch]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 sm:px-6">
        {status === 'error' ? (
          <div className="card mt-10 text-center">
            <p>Could not load plans and menu.</p>
            <button className="btn-primary mt-4" onClick={() => dispatch(fetchCatalog())}>
              Try again
            </button>
          </div>
        ) : !hydrated || status === 'idle' ? (
          <div className="mt-10"><SkeletonGrid count={3} /></div>
        ) : (
          children
        )}
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2500} theme={theme} />
    </div>
  );
}
