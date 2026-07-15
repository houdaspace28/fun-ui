import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PackList from "@/components/docs/PackList";

export const metadata: Metadata = {
  title: "navigators — neatUI",
  description: "components that move people around, so they never feel lost",
};

/** The navigators pack — component slugs resolved from the registry. */
const PACK = ["navbar", "sidebar"];

export default function NavigatorsPage() {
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
              navigators
            </h1>
            <p className="text-lg leading-snug sm:text-2xl sm:leading-tight">
              components that move people around, so they never feel lost
            </p>
          </div>

          {/* component list — opens the docs sheet on click */}
          <PackList slugs={PACK} />
        </div>
      </main>
    </div>
  );
}
