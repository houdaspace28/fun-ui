import Image from "next/image";
import Link from "next/link";
import InfoTip from "@/components/InfoTip";
import SiteHeader from "@/components/SiteHeader";
import { PACKS } from "@/lib/packs";

/**
 * The library's component categories, named as the design intends —
 * abstract verbs-as-nouns, each a folder on the desktop with a resident meme.
 * They live in lib/packs.ts; `href` is set only for the ones we've built, so
 * the rest stay inert until their pack lands.
 */
/* fixed box so every folder's name lands on the same line, whatever the
   resident meme's aspect ratio */
const folderClass =
  "group flex h-[74px] w-[76px] items-end justify-center transition-transform duration-150 ease-out hover:-translate-y-1 sm:h-[84px] sm:w-[86px]";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />

      {/* centered hero */}
      <main className="flex min-h-screen items-center justify-center px-5 py-28 sm:py-0">
        <div className="flex w-full max-w-160 flex-col items-start gap-10 sm:gap-16">
          {/* title + tagline */}
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold leading-none sm:text-2xl">
                neatUI
              </h1>
              <span className="rounded-3xl border border-black px-2.5 py-0.5 text-sm leading-none sm:px-3 sm:text-base">
                v 1.0
              </span>
            </div>
            {/* `ideas` is an inline sticker so it wraps like a word on narrow screens */}
            <p className="text-lg leading-snug sm:text-2xl sm:leading-tight">
              a neat ui library for websites about simple &amp; creative{" "}
              <Image
                src="/landing/ideas.png"
                alt="ideas"
                width={77}
                height={25}
                className="inline-block h-[1.1em] w-auto translate-y-[0.12em]"
              />
            </p>
          </div>

          {/* folders — reflow like desktop icons on mobile, single spread row on desktop */}
          <div className="flex w-full flex-wrap items-start justify-center gap-x-5 gap-y-6 sm:flex-nowrap sm:justify-between sm:gap-0">
            {PACKS.map(({ slug, src, href, blurb }) => {
              const icon = (
                <Image
                  src={src}
                  alt=""
                  width={86}
                  height={74}
                  className="max-h-full w-auto object-contain transition group-hover:drop-shadow-[0_6px_8px_rgba(0,0,0,0.12)]"
                />
              );
              const name = (
                <span className="whitespace-nowrap text-[10px] font-bold leading-none">
                  {slug}
                </span>
              );

              return (
                <div
                  key={slug}
                  className="flex flex-col items-center gap-[3px]"
                >
                  {href ? (
                    <Link href={href} aria-label={slug} className={folderClass}>
                      {icon}
                    </Link>
                  ) : (
                    <button type="button" aria-label={slug} className={folderClass}>
                      {icon}
                    </button>
                  )}

                  {/* the name sits beside the info button, so it can't be
                      nested inside the folder's link */}
                  <span className="flex items-center gap-1">
                    {href ? (
                      <Link href={href} className="hover:underline">
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                    <InfoTip label={slug}>{blurb}</InfoTip>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
