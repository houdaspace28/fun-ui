import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

/**
 * The library's component categories, named as the design intends —
 * abstract verbs-as-nouns, each a folder on the desktop with a resident meme.
 * `href` is set only for categories whose page exists yet; the rest are inert
 * for now (continuous enhancement — we add routes as we build the packs).
 */
const FOLDERS = [
  {
    slug: "positioners",
    src: "/landing/folder-positioners.png",
    href: "/positioners",
  },
  { slug: "servers", src: "/landing/folder-servers.png" },
  { slug: "activators", src: "/landing/folder-activators.png" },
  { slug: "collectors", src: "/landing/folder-collectors.png" },
  { slug: "navigators", src: "/landing/folder-navigators.png" },
] as const;

const folderClass =
  "group flex w-[76px] flex-col items-center gap-[3px] transition-transform duration-150 ease-out hover:-translate-y-1 sm:w-[86px]";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />

      {/* centered hero */}
      <main className="flex min-h-screen items-center justify-center px-5 py-28 sm:py-0">
        <div className="flex w-full max-w-[640px] flex-col items-start gap-10 sm:gap-16">
          {/* title + tagline */}
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold leading-none sm:text-2xl">
                neatUI
              </h1>
              <span className="rounded-[24px] border border-black px-2.5 py-0.5 text-sm leading-none sm:px-3 sm:text-base">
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
            {FOLDERS.map(({ slug, src, ...rest }) => {
              const href = "href" in rest ? rest.href : undefined;
              const inner = (
                <>
                  <Image
                    src={src}
                    alt=""
                    width={86}
                    height={74}
                    className="h-auto w-full transition group-hover:drop-shadow-[0_6px_8px_rgba(0,0,0,0.12)]"
                  />
                  <span className="text-[10px] font-bold leading-none">
                    {slug}
                  </span>
                </>
              );

              return href ? (
                <Link
                  key={slug}
                  href={href}
                  aria-label={slug}
                  className={folderClass}
                >
                  {inner}
                </Link>
              ) : (
                <button
                  key={slug}
                  type="button"
                  aria-label={slug}
                  className={folderClass}
                >
                  {inner}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
