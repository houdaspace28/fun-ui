import Image from "next/image";
import Link from "next/link";

/**
 * The shared desktop-style top bar: mascot + credit on the left, the CD on the
 * right. Reused across every page so the shell stays consistent.
 */
export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 px-5 pt-5 sm:px-[34px] sm:pt-7">
      <div className="flex items-center gap-3 sm:gap-4">
        <Link href="/" aria-label="neatUI home" className="shrink-0">
          <Image
            src="/landing/logo-spongebob.png"
            alt="neatUI mascot"
            width={40}
            height={40}
            priority
            className="h-9 w-9 sm:h-10 sm:w-10"
          />
        </Link>
        <p className="text-xs font-medium sm:text-sm">
          with love,{" "}
          <a
            href="https://github.com/houdaspace28"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            houda
          </a>{" "}
          &amp;{" "}
          <a
            href="https://www.anthropic.com/claude-code"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            claude
          </a>
        </p>
      </div>
      <Image
        src="/landing/cd.png"
        alt=""
        width={60}
        height={59}
        priority
        className="h-auto w-12 shrink-0 sm:w-[60px]"
      />
    </header>
  );
}
