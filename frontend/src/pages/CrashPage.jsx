// Replaces the router's default error screen, which shows technical details.
export default function CrashPage() {
  return (
    <main role="alert" className="px-4 py-24 text-center">
      <h1 className="text-3xl">Something went wrong</h1>
      <p className="mt-2">Please reload the page.</p>
      <a href="/" className="mt-4 inline-block font-semibold text-brand-700">
        Go to the home page
      </a>
    </main>
  );
}
