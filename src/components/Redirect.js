'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Next.js has no <Navigate>; redirect from an effect and render nothing meanwhile.
export default function Redirect({ to }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(to);
  }, [router, to]);
  return null;
}
