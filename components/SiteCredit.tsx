/**
 * The credit line, centered at the bottom of every page. Sits below the sheet
 * overlay (z-50) on purpose — it's ambient, not chrome.
 */
export default function SiteCredit() {
  return (
    <p className="pointer-events-none fixed inset-x-0 bottom-5 z-10 text-center text-xs font-medium sm:bottom-7 sm:text-sm">
      with love,{" "}
      <a
        href="https://www.anthropic.com/claude-code"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto underline"
      >
        claude
      </a>{" "}
      &amp;{" "}
      <a
        href="https://github.com/houdaspace28"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto underline"
      >
        houda
      </a>
    </p>
  );
}
