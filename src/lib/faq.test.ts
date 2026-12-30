import { describe, expect, it } from "vitest";
import { extractFaq } from "./faq";

describe("extractFaq", () => {
  it("reads only the questions inside the FAQ section, as plain text", () => {
    const markdown = [
      "## Intro",
      "### Not a question",
      "Text",
      "## Perguntas frequentes",
      "",
      "### O que é `MCP`?",
      "",
      "Um [protocolo](https://example.com) **aberto**.",
      "",
      "Segundo parágrafo.",
      "",
      "### E depois?",
      "",
      "Nada.",
      "",
      "## Resumindo",
      "### Fora",
      "Text",
    ].join("\n");

    expect(extractFaq(markdown)).toEqual([
      {
        question: "O que é MCP?",
        answer: "Um protocolo aberto. Segundo parágrafo.",
      },
      { question: "E depois?", answer: "Nada." },
    ]);
  });

  it("supports the English heading and posts without a FAQ", () => {
    expect(
      extractFaq("## Frequently asked questions\n\n### Why?\n\nBecause."),
    ).toEqual([{ question: "Why?", answer: "Because." }]);
    expect(extractFaq("## Intro\n\n### Why?\n\nBecause.")).toEqual([]);
  });
});
