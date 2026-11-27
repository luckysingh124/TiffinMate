import Link from 'next/link';

// Rendered inside the root layout, so the navbar and footer stay.
export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <p className="text-6xl" aria-hidden="true">🍽️</p>
      <h1 className="mt-4 font-display text-4xl font-bold">This page is off the menu</h1>
      <p className="muted mt-2">We couldn't find what you were looking for.</p>
      <Link href="/" className="btn-primary mt-6">Back to home</Link>
    </section>
  );
}
