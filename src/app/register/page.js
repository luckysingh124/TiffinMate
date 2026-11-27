import { Suspense } from 'react';
import AuthForm from '../../components/AuthForm';

// AuthForm reads ?from= via useSearchParams, which needs a Suspense boundary.
export default function Page() {
  return (
    <Suspense>
      <AuthForm mode="register" />
    </Suspense>
  );
}
