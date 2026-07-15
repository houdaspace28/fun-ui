import { Fragment } from "react";
import Scribble from "./Scribble";

export type Crumb = { label: string; href?: string };

/** lucide/chevron-right */
function Separator() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-neutral-300"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/**
 * The trail behind you. The last crumb is where you are — it wears the
 * Scribble and isn't a link. Container-responsive: in a narrow box the middle
 * crumbs fold into an ellipsis so the trail never wraps into a mess.
 */
export default function Breadcrumbs({
  items,
  className = "",
}: {
  items: Crumb[];
  className?: string;
}) {
  const last = items.length - 1;

  return (
    <nav
      aria-label="Breadcrumb"
      // if the trail still doesn't fit once folded, it scrolls rather than
      // bleeding out of whatever it's sitting in
      className={`@container w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <ol className="flex w-max items-center gap-1 text-sm">
        {items.map((item, i) => {
          const isLast = i === last;
          const isMiddle = i > 0 && !isLast;

          return (
            <Fragment key={`${item.label}-${i}`}>
              <li
                className={`items-center gap-1 ${isMiddle ? "hidden @sm:flex" : "flex"}`}
              >
                {i > 0 && <Separator />}

                {isLast ? (
                  <span
                    aria-current="page"
                    className="relative whitespace-nowrap px-2 py-0.5 font-medium"
                  >
                    <Scribble className="text-black" strokeWidth={1.5} />
                    <span className="relative">{item.label}</span>
                  </span>
                ) : (
                  <a
                    href={item.href ?? "#"}
                    className="whitespace-nowrap rounded-full px-2 py-0.5 text-neutral-500 transition-colors hover:text-black"
                  >
                    {item.label}
                  </a>
                )}
              </li>

              {/* stands in for the folded middle — narrow containers only, and
                  it sits right after the first crumb where the gap actually is */}
              {i === 0 && items.length > 2 && (
                <li className="flex items-center gap-1 @sm:hidden">
                  <Separator />
                  <span className="px-1 text-neutral-400">…</span>
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
