export interface FaqItem {
  question: string;
  answer: string;
}

// Matches the section title the posts use in each language.
const FAQ_HEADING =
  /^## (Perguntas frequentes|Frequently asked questions)\s*$/m;

/**
 * Reads the FAQ section of a post (an h2 with one h3 per question), so the
 * FAQPage JSON-LD always repeats the visible text.
 */
export function extractFaq(markdown: string): FaqItem[] {
  const section = markdown.split(FAQ_HEADING)[2]?.split(/^## /m)[0] ?? "";
  return section
    .split(/^### /m)
    .slice(1)
    .map((entry) => {
      const [question, ...answer] = entry.split("\n");
      return { question: toText(question), answer: toText(answer.join("\n")) };
    });
}

// shortcut: only strips links, emphasis and code marks, extend it if an answer uses lists or images.
function toText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
