import Image from "next/image";
import Link from "next/link";

/**
 * The shared desktop-style top bar: the logo (mascot + "neat", one link home)
 * on the left, the CD on the right. Reused across every page so the shell stays
 * consistent. The credit line lives in <SiteCredit />, pinned to the bottom-left.
 */
export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 px-5 pt-5 sm:px-[34px] sm:pt-7">
      {/* the library's logo: mascot + wordmark, one target, goes home */}
      <Link
        href="/"
        aria-label="neatUI home"
        className="group flex shrink-0 items-center gap-2 sm:gap-2.5"
      >
        <Image
          src="/landing/logo-spongebob.png"
          alt=""
          width={40}
          height={40}
          priority
          className="h-9 w-9 transition-transform duration-150 ease-out group-hover:-rotate-6 sm:h-10 sm:w-10"
        />
        <span className="text-lg font-bold leading-none sm:text-xl">neatUI</span>
      </Link>
      <Image
        src="/landing/cd.png"
        alt=""
        width={60}
        height={59}
        priority
        className="h-auto w-12 shrink-0 sm:w-15"
      />
    </header>
  );
}
