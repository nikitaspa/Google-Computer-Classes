import Link from 'next/link';
export default function Missing() {
  return (
    <main className="wrap block">
      <h1>Page not found</h1>
      <Link className="btn" href="/">
        Back to home
      </Link>
    </main>
  );
}
