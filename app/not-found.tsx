import { site } from "@/lib/site";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center bg-ivory px-5 text-center">
      <p className="text-[0.68rem] uppercase tracking-[0.32em] text-gold">404</p>
      <h1 className="mt-4 font-display text-5xl">This page is not on the grounds.</h1>
      <p className="mt-4 max-w-md text-muted">
        Return to {site.name}, or send an enquiry if you were looking for the
        house.
      </p>
      <Link
        href="/"
        className="mt-8 border border-ink bg-ink px-6 py-3 text-[0.72rem] uppercase tracking-[0.2em] text-ivory"
      >
        Back to Home
      </Link>
    </main>
  );
}
