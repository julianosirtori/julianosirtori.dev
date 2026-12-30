import { TestimonialWall } from "@/components/Audience/Testimonials";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CaseStudies } from "@/components/CaseStudies";
import { ContactForm } from "@/components/ContactForm";
import { LeadLink } from "@/components/LeadLink";
import { importLocale } from "@/locales";
import { Link } from "@/locales/navigation";
import { alternatesFor, openGraphFor } from "@/lib/seo";

interface WorkWithMeProps {
  params: Promise<{
    lang: string;
  }>;
}

const availabilityKeys = [
  "availability.longTerm",
  "availability.freelance",
  "availability.mentoring",
  "availability.speaking",
] as const;

const contributionKeys = [
  "contributions.web",
  "contributions.mobile",
  "contributions.ai",
  "contributions.architecture",
  "contributions.mentoring",
] as const;

const evidenceLinkClass =
  "text-fg border-border hover:border-accent hover:text-accent focus-visible:ring-accent rounded-sm border-b pb-0.5 transition-colors focus-visible:ring-2 focus-visible:outline-none";

export async function generateMetadata({
  params,
}: WorkWithMeProps): Promise<Metadata> {
  const { lang } = await params;
  const { messages } = await importLocale(lang);
  const title = `${messages.workWithMe.title} | Juliano Sirtori`;
  const description = messages.workWithMe.metaDescription;

  return {
    title,
    description,
    alternates: alternatesFor(lang, "/work-with-me"),
    openGraph: openGraphFor(lang, "/work-with-me", title, description),
  };
}

export default async function WorkWithMe({ params }: WorkWithMeProps) {
  const { lang } = await params;
  setRequestLocale(lang);

  const t = await getTranslations("workWithMe");
  const tGlobal = await getTranslations("global");

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pt-20 pb-20 lg:pt-28">
      <header className="max-w-3xl pb-16">
        <p className="text-accent mb-5 font-mono text-xs tracking-[0.16em] uppercase">
          {t("kicker")}
        </p>
        <h1 className="text-fg mb-6 text-5xl font-semibold tracking-tight md:text-6xl">
          {t("title")}
        </h1>
        <p className="text-fg-muted max-w-[62ch] text-lg leading-relaxed">
          {t("description")}
        </p>
      </header>

      <div className="border-border grid gap-12 border-y py-12 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="text-fg mb-4 text-2xl font-semibold tracking-tight">
            {t("availability.title")}
          </h2>
          <p className="text-fg-muted mb-6 text-[15px] leading-relaxed">
            {t("availability.intro")}
          </p>
          <ul className="text-fg-muted flex flex-col gap-3 text-sm leading-relaxed">
            {availabilityKeys.map((key) => (
              <li key={key} className="border-border border-l-2 pl-4">
                {t(key)}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-fg mb-4 text-2xl font-semibold tracking-tight">
            {t("contributions.title")}
          </h2>
          <ul className="text-fg-muted flex flex-col gap-3 text-sm leading-relaxed">
            {contributionKeys.map((key) => (
              <li key={key}>
                {t(key)}
                {key === "contributions.web" && (
                  <p className="text-fg-muted mt-1">
                    {t.rich("contributions.webEvidence", {
                      link: (chunks) => (
                        <Link
                          href="/blog/contratar-desenvolvedor-nextjs"
                          className={evidenceLinkClass}
                        >
                          {chunks}
                        </Link>
                      ),
                    })}
                  </p>
                )}
                {key === "contributions.ai" && (
                  <p className="text-fg-muted mt-1">
                    {t.rich("contributions.aiEvidence", {
                      link: (chunks) => (
                        <Link href="/skills" className={evidenceLinkClass}>
                          {chunks}
                        </Link>
                      ),
                    })}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <p className="text-fg-subtle mt-6 text-sm leading-relaxed">
            {t("contributions.description")}
          </p>
        </section>
      </div>

      <CaseStudies
        lang={lang}
        title={t("cases.title")}
        intro={t("cases.intro")}
        stackLabel={t("cases.stack")}
      />

      <TestimonialWall lang={lang} />

      <section className="grid gap-10 pt-14 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <h2 className="text-fg mb-4 text-2xl font-semibold tracking-tight">
            {t("start.title")}
          </h2>
          <p className="text-fg-muted text-[15px] leading-relaxed">
            {t("start.description")}
          </p>
          <p className="text-fg-muted mt-5 text-sm leading-relaxed">
            {t("start.alternative")}
          </p>
          <div className="mt-4 flex flex-col items-start gap-2 text-sm">
            <LeadLink
              href={`mailto:${tGlobal("email")}`}
              action="email"
              className="text-fg hover:text-accent transition-colors"
            >
              {t("start.email")}
            </LeadLink>
            <LeadLink
              href={tGlobal("social.linkedin")}
              action="linkedin"
              external
              className="text-fg hover:text-accent transition-colors"
            >
              {t("start.linkedin")}
            </LeadLink>
          </div>
          <p className="text-accent mt-5 font-mono text-xs">
            {t("start.responseTime")}
          </p>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
