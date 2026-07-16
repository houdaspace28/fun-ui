import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

/**
 * The 404. Root `app/not-found.tsx` catches every unmatched URL, and it renders
 * inside the root layout — so the header and site credit come along for free.
 * Leans into the desktop metaphor: you opened a folder that isn't there.
 */
export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />

      <main className="flex min-h-screen items-center justify-center px-5 py-28 sm:py-0">
        <div className="flex w-full max-w-lg flex-col items-start gap-7">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-400">
              error 404
            </p>
            <h1 className="text-4xl font-bold leading-none sm:text-5xl">
              this folder is empty.
            </h1>
            <p className="text-lg leading-snug text-neutral-500 sm:text-xl">
              the page you&rsquo;re after got moved, renamed, or never existed.
              happens to the best of us.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-black bg-black px-5 py-2 text-sm font-medium text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-all duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_0_rgba(0,0,0,1)]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            back to the desktop
          </Link>
        </div>
      </main>
    </div>
  );
}
