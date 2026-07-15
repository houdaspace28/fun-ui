import Scribble from "./Scribble";

export type CardProps = {
  /** small hand-circled label above the title */
  tag?: string;
  title: string;
  description: string;
  /** anything visual — an emoji, an <Image>, an icon */
  media?: React.ReactNode;
  /** call-to-action label; omitted = no button */
  action?: string;
  href?: string;
  className?: string;
};

/**
 * A content card. No state, so it stays a server component unless you give it
 * interactive children. Container-responsive: stacks in a narrow box, goes
 * side-by-side once its own container passes ~24rem.
 */
export default function Card({
  tag,
  title,
  description,
  media,
  action,
  href = "#",
  className = "",
}: CardProps) {
  return (
    <article className={`@container w-full ${className}`}>
      <div className="flex flex-col gap-4 rounded-2xl border border-black bg-white p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-transform duration-150 ease-out hover:-translate-y-0.5 @sm:flex-row @sm:items-start">
        {/* side-by-side, the media stays a true square and the card grows
            around it — flex can't stretch it AND keep it square, so square wins */}
        {media && (
          <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-xl border border-black bg-[#F5F1E8] text-4xl @sm:aspect-square @sm:h-auto @sm:w-36">
            {media}
          </div>
        )}

        <div className="flex flex-col items-start gap-1.5">
          {tag && (
            <span className="relative px-2 py-0.5 text-[11px] font-medium">
              <Scribble className="text-black" strokeWidth={1.5} />
              <span className="relative">{tag}</span>
            </span>
          )}
          <h3 className="text-lg font-bold leading-tight">{title}</h3>
          <p className="text-sm leading-snug text-neutral-500">{description}</p>
          {action && (
            <a
              href={href}
              className="mt-2 inline-block rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white transition-transform duration-150 ease-out hover:-rotate-2"
            >
              {action}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
