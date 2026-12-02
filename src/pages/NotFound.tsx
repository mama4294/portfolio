import { Link } from "react-router";

export function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col justify-center py-20">
      <title>Page not found — Matthew Malone</title>
      <p className="text-steel">404</p>
      <h1 className="wdth-expanded mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
        This page doesn't exist
      </h1>
      <p className="mt-4 max-w-md text-lg text-steel">The link may be out of date, or the address may have a typo.</p>
      <Link
        to="/"
        className="mt-8 self-start rounded-sm bg-signal px-5 py-3 font-semibold text-signal-ink hover:opacity-90"
      >
        Go to the home page
      </Link>
    </section>
  );
}
