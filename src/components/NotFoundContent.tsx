import Link from "next/link";

// The branded 404 message. Used by app/global-not-found.tsx (addresses that match no
// route) and app/[lang]/not-found.tsx (addresses like /xyz that look like a language page).
export function NotFoundContent() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-deep px-5 py-16 text-white">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold tracking-wide text-lilac">404</p>
        <h1 className="heading mt-3 text-[clamp(2rem,6vw,2.75rem)]">This page does not exist</h1>
        <p className="mt-4 text-mist">
          The address may be wrong, or the page may have moved. The Zunova launch list is on the
          home page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center rounded-full bg-lilac px-7 font-semibold text-plum hover:bg-white"
        >
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
