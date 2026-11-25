import type { CSSProperties } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/content/site";

/** "WORK  /  D'ORO" → ["WORK", "D'ORO"]. Any "CASE STUDY 07" part is dropped. */
export function crumbParts(text: string) {
  return text
    .split("/")
    .map((s) => s.trim())
    .filter((s) => s && !/^case study\b/i.test(s));
}

/** True for a case-study breadcrumb line ("WORK / …"). */
export function isCrumb(text: string) {
  return /^WORK\s+\/\s+/i.test(text);
}

/**
 * Case-study breadcrumb: WORK goes to the Work page, the project name goes back to the top of
 * this page. Keeps the look of the line it replaces (pass that line's classes/styles).
 */
export function Crumb({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const parts = crumbParts(text);
  return (
    <nav aria-label="Breadcrumb" className={className} style={style}>
      <ol className="flex flex-wrap items-center gap-x-[0.5em]">
        {parts.map((p, i) => {
          const last = i === parts.length - 1;
          return (
            <li key={`${i}-${p}`} className="flex items-center gap-x-[0.5em]">
              {i > 0 && <span aria-hidden>/</span>}
              {last ? (
                <a href="#" aria-current="page" className="cs-crumb-link">
                  {p}
                </a>
              ) : (
                <SmartLink href={routes.work} className="cs-crumb-link">
                  {p}
                </SmartLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
