"use client";

import { useT } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { projects } from "@/lib/data";
import { landingPath } from "@/lib/landing";
import {
  BODY,
  BUTTON,
  CardGrid,
  Faq,
  LandingShell,
  Section,
} from "./LandingShell";

/**
 * The AI page argues from education first. Its reader may not know what an
 * agent is, may have been sold a chatbot already, or may suspect the whole
 * category is noise — so the page teaches before it sells, and the sharpest
 * thing on it is a side-by-side that admits what a chatbot cannot do.
 *
 * It also carries the only consultation ladder of the three. AI work that
 * starts from the technology is how AI projects fail, and saying so plainly
 * is more persuasive here than another grid of capabilities.
 */
export function AiLanding() {
  const t = useT();
  const page = t.landing.ai;
  const salindia = projects.find((p) => p.id === "salindia");
  const salindiaCopy = t.work.projects["salindia"];

  return (
    <LandingShell id="ai">
      <Section title={page.positioning.title} intro={page.positioning.intro}>
        <CardGrid items={page.positioning.items} />
      </Section>

      {/*
        The explainer. Two columns that are deliberately unequal in what they
        promise: the chatbot side is allowed to look modest, because
        overselling the comparison is what makes the whole category sound
        like hype.
      */}
      <Section title={page.agentic.title} intro={page.agentic.intro}>
        <div className="mt-7 grid gap-4 md:mt-9 md:grid-cols-2">
          <div className="border-ink-line bg-ink-raised/40 border p-5 md:p-6">
            <h3 className="text-ivory-dim font-mono text-[0.7rem] tracking-[0.22em] uppercase">
              {page.agentic.chatbotLabel}
            </h3>
            <p className="text-ivory-faint mt-4 font-mono text-[0.82rem] leading-relaxed tracking-[0.04em]">
              {page.agentic.chatbotFlow}
            </p>
            <p className="text-ivory-dim mt-4 max-w-[46ch] text-[0.9rem] leading-relaxed text-pretty">
              {page.agentic.chatbotBody}
            </p>
          </div>

          <div className="border-gold-deep/50 bg-ink-raised/60 border p-5 md:p-6">
            <h3 className="text-gold font-mono text-[0.7rem] tracking-[0.22em] uppercase">
              {page.agentic.agentLabel}
            </h3>
            <p className="text-ivory mt-4 font-mono text-[0.82rem] leading-relaxed tracking-[0.04em]">
              {page.agentic.agentFlow}
            </p>
            <p className="text-ivory-dim mt-4 max-w-[46ch] text-[0.9rem] leading-relaxed text-pretty">
              {page.agentic.agentBody}
            </p>
          </div>
        </div>

        {/* The qualifier belongs in the section, not a footnote. */}
        <p
          className={`${BODY} border-ink-line mt-5 max-w-[68ch] border-l-2 pl-5`}
        >
          {page.agentic.note}
        </p>
      </Section>

      {/*
        The ladder. An ordered list because the order is the argument —
        prototyping before mapping permissions is exactly the mistake this
        section exists to prevent.
      */}
      <Section title={page.consult.title} intro={page.consult.intro}>
        <ol className="mt-7 grid list-none gap-3 md:mt-9 md:grid-cols-2">
          {page.consult.steps.map((step, i) => (
            <li
              key={step.label}
              className="border-ink-line bg-ink-raised/40 flex gap-4 border p-5"
            >
              <span
                aria-hidden="true"
                className="text-gold mt-0.5 shrink-0 font-mono text-[0.75rem] tabular-nums"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-ivory text-[0.98rem] leading-snug font-medium tracking-tight">
                  {step.label}
                </h3>
                <p className="text-ivory-dim mt-1.5 text-[0.88rem] leading-relaxed text-pretty">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/*
        Salindia rather than the whole portfolio: it is the one shipped
        product on the list that is actually an AI product, and naming the
        other two here would dilute that.
      */}
      <Section title={page.proof.title}>
        <div className="mt-6 flex flex-col gap-4">
          <p className="text-gold font-mono text-[0.64rem] tracking-[0.2em] uppercase">
            {salindiaCopy.category}
          </p>
          <p className={`${BODY} max-w-[62ch]`}>{page.proof.body1}</p>
          <p className={`${BODY} max-w-[62ch]`}>{page.proof.body2}</p>
          {salindia && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={salindia.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("seo_portfolio_click", {
                    service: "ai",
                    page_path: landingPath("ai"),
                    project: salindia.id,
                    destination_type: "external",
                  })
                }
                className={BUTTON}
              >
                {page.proof.cta}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-400 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>
          )}
        </div>
      </Section>

      <Faq items={page.faq.items} />
    </LandingShell>
  );
}
