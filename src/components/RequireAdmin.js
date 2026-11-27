'use client';

import { useSelector } from 'react-redux';
import { selectIsAdmin } from '../store/authSlice';
import { selectHydrated } from '../store';
import Redirect from './Redirect';

export default function RequireAdmin({ children }) {
  const hydrated = useSelector(selectHydrated);
  const isAdmin = useSelector(selectIsAdmin);
  if (!hydrated) return null;
  return isAdmin ? children : <Redirect to="/" />;
}
