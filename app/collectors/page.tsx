import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PackList from "@/components/docs/PackList";

export const metadata: Metadata = {
  title: "collectors — neatUI",
  description: "components that take what people type or pick, and keep it",
};

/** The collectors pack — component slugs resolved from the registry. */
const PACK = ["input", "textarea", "selector"];

export default function CollectorsPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />

      <main className="flex min-h-screen items-center justify-center px-5 py-28 sm:py-0">
        {/* w-fit lets the block hug the one-line description on desktop,
            while max-w-full lets it wrap on narrow screens */}
        <div className="flex w-fit max-w-full flex-col gap-12 sm:gap-[76px]">
          {/* title + description */}
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold leading-tight sm:text-2xl">
              collectors
            </h1>
            <p className="text-lg leading-snug sm:text-2xl sm:leading-tight">
              components that take what people type or pick, and keep it
            </p>
          </div>

          {/* component list — opens the docs sheet on click */}
          <PackList slugs={PACK} />
        </div>
      </main>
    </div>
  );
}
