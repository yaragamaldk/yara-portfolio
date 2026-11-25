import overrides from "@/content/case-studies/asset-overrides.json";

/**
 * URL of a case-study image (public/case-studies/<path>). The overrides map is empty on
 * the real site; the private preview fills it so some images can be served from elsewhere.
 */
export function caseStudyAsset(path: string): string {
  return (overrides as Record<string, string>)[path] ?? `/case-studies/${path}`;
}
