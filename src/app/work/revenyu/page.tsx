import { notFound } from "next/navigation";

/**
 * Revenyu's case study is built but not published yet (Yara's call, Nov 2026): this URL shows the 404 page.
 * Everything is kept (flow/revenyu.json, public/case-studies/revenyu/, its world and nav colours).
 * To publish it: copy src/app/work/doro/page.tsx over this file and replace "doro" with "revenyu",
 * uncomment its p("revenyu", …) line in src/content/projects.ts and add "revenyu" back to caseStudySlugs in src/content/projects.ts, and point the government platform's
 * "next" (src/content/case-studies/government-platform.ts) back at "revenyu".
 */
export default function Page() {
  notFound();
}
