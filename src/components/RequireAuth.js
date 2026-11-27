'use client';

import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectUser } from '../store/authSlice';
import { selectHydrated } from '../store';
import Redirect from './Redirect';

export default function RequireAuth({ children }) {
  const hydrated = useSelector(selectHydrated);
  const user = useSelector(selectUser);
  const pathname = usePathname();
  if (!hydrated) return null;
  return user ? children : <Redirect to={`/login?from=${encodeURIComponent(pathname)}`} />;
}
