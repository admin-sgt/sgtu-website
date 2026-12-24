/**
 * "Search for anything": a large, AI-assisted site search with popular
 * searches below.
 *
 *  1. Suggestions (always on): as the visitor types, matching pages from the
 *     site's own link index appear in a listbox (ARIA combobox pattern).
 *  2. AI answers (on when NEXT_PUBLIC_AI_SEARCH_URL is set): the question goes to
 *     the ai-search service (apps/ai-search), which answers with Claude from the
 *     site's index and pages. If the service fails, the form falls back to
 *     Google limited to the university's domain.
 *
 * This server component builds the link index; SearchFind (client) renders the
 * section and runs the combobox and the AI answer.
 */
import SearchFind from "./SearchFind";
import { azIndex, popularSearches, searchAction } from "@/data/menu";

const index = azIndex().flatMap((g) => g.links).map(({ label, href }) => ({ label, href }));
const aiUrl = process.env.NEXT_PUBLIC_AI_SEARCH_URL ?? "";

export default function SearchSection() {
  return (
    <SearchFind
      pages={index}
      aiUrl={aiUrl}
      action={searchAction}
      popular={popularSearches.map(({ label, href }) => ({ label, href }))}
    />
  );
}
