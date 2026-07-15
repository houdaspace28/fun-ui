import type { Metadata } from "next";
import InfoTip from "@/components/InfoTip";
import SiteHeader from "@/components/SiteHeader";
import PackList from "@/components/docs/PackList";
import { packBySlug } from "@/lib/packs";

export const metadata: Metadata = {
  title: "positioners — neatUI",
  description: "components that serve for general layout and structure",
};

/** The positioners pack — component slugs resolved from the registry. */
const PACK = ["navbar", "sidebar"];

export default function PositionersPage() {
  const pack = packBySlug("positioners");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />

      <main className="flex min-h-screen items-center justify-center px-5 py-28 sm:py-0">
        {/* w-fit lets the block hug the one-line description on desktop,
            while max-w-full lets it wrap on narrow screens */}
        <div className="flex w-fit max-w-full flex-col gap-12 sm:gap-[76px]">
          {/* title + description */}
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-2">
              <h1 className="text-xl font-bold leading-tight sm:text-2xl">
                positioners
              </h1>
              {pack && <InfoTip label="positioners">{pack.blurb}</InfoTip>}
            </span>
            <p className="text-lg leading-snug sm:text-2xl sm:leading-tight">
              components that serve for general layout and structure
            </p>
          </div>

          {/* component list — opens the docs modal on click */}
          <PackList slugs={PACK} />
        </div>
      </main>
    </div>
  );
}
