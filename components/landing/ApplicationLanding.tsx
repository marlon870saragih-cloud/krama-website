"use client";

import Image from "next/image";
import { useT } from "@/lib/i18n";
import { projects } from "@/lib/data";
import { screenPath } from "@/lib/screens";
import {
  BODY,
  CardGrid,
  Faq,
  InternalCta,
  LandingShell,
  Section,
  StepList,
} from "./LandingShell";

/**
 * The application page argues from recognition, not from credibility. Its
 * reader is not shopping around — they are already living with a process
 * that has outgrown a spreadsheet, and the page's job is to name that
 * situation precisely enough to be believed.
 *
 * So it leads with what can be built, then the symptoms, then one project in
 * depth. Depth rather than breadth is the point: three thumbnails prove a
 * studio ships; one system explained properly proves it understands
 * operations.
 */
export function ApplicationLanding() {
  const t = useT();
  const page = t.landing.application;

  const maritim = projects.find((p) => p.id === "maritim-suite");
  const maritimCopy = t.work.projects["maritim-suite"];

  return (
    <LandingShell id="application">
      <Section title={page.positioning.title} intro={page.positioning.intro}>
        <CardGrid items={page.positioning.items} />
      </Section>

      <Section title={page.problem.title} intro={page.problem.intro}>
        <CardGrid items={page.problem.items} />
      </Section>

      {/*
        One project, given room. Everything said here comes from the Work
        screen's own description — nothing about the client's operations,
        their data, or how the system is hosted, none of which is ours to
        publish.
      */}
      <Section title={page.proof.title}>
        <div className="mt-7 grid gap-7 md:mt-9 md:grid-cols-2 md:gap-10">
          {maritim?.image && (
            <div className="border-ink-line relative aspect-[16/10] overflow-hidden border">
              <Image
                src={maritim.image}
                alt={`${maritim.name} — ${maritimCopy.category}`}
                fill
                sizes="(min-width: 768px) 46vw, 90vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-col gap-4">
            <p className="text-gold font-mono text-[0.64rem] tracking-[0.2em] uppercase">
              {maritimCopy.category}
            </p>
            <p className={`${BODY} max-w-[58ch]`}>{page.proof.body1}</p>
            <p className={`${BODY} max-w-[58ch]`}>{page.proof.body2}</p>
            <div className="mt-2">
              <InternalCta
                service="application"
                location="section"
                href={screenPath("work")}
                label={page.proof.cta}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section title={page.process.title} intro={page.process.intro}>
        <StepList steps={page.process.steps} />
      </Section>

      <Faq items={page.faq.items} />
    </LandingShell>
  );
}
