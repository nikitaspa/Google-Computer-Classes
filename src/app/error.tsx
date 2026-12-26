'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap block">
      <h1>We couldn’t open this page</h1>
      <p>Try loading it again.</p>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
