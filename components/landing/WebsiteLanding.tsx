"use client";

import Image from "next/image";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { projects } from "@/lib/data";
import { contact } from "@/lib/site";
import { screenPath } from "@/lib/screens";
import { landingPath } from "@/lib/landing";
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
 * The website page argues from credibility: here is what goes wrong, here is
 * what we can build, here is how it runs, here is proof, here is why us, and
 * here is what being in the same city is actually worth.
 *
 * It is the only one of the three that shows the full portfolio strip — a
 * visitor comparing web studios is shopping on evidence, and three finished
 * sites answer that faster than any paragraph.
 */
export function WebsiteLanding() {
  const t = useT();
  const page = t.landing.website;
  const c = t.landing.common;

  return (
    <LandingShell id="website">
      <Section title={page.problem.title} intro={page.problem.intro}>
        <CardGrid items={page.problem.items} />
      </Section>

      <Section title={page.offer.title} intro={page.offer.intro}>
        <CardGrid items={page.offer.items} />
      </Section>

      <Section title={page.process.title} intro={page.process.intro}>
        <StepList steps={page.process.steps} />
      </Section>

      {/*
        Real projects only, described in exactly the words the Work screen
        already uses. No metrics: KRAMA has not published verified numbers
        for these, and inventing a "+120% traffic" is the fastest way to make
        every other claim on the page worth less.
      */}
      <Section title={c.portfolioTitle}>
        <ul className="mt-7 grid list-none gap-4 md:mt-9 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const copy = t.work.projects[project.id as keyof typeof t.work.projects];
            return (
              <li key={project.id} className="border-ink-line border">
                {project.image && (
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.name} — ${copy.category}`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-gold font-mono text-[0.64rem] tracking-[0.2em] uppercase">
                    {copy.category}
                  </p>
                  <h3 className="text-ivory mt-2 text-[1.05rem] font-medium tracking-tight">
                    {project.name}
                  </h3>
                  <p className="text-ivory-dim mt-2 text-[0.88rem] leading-relaxed text-pretty">
                    {copy.description}
                  </p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("seo_portfolio_click", {
                        service: "website",
                        page_path: landingPath("website"),
                        project: project.id,
                        destination_type: "external",
                      })
                    }
                    className="text-ivory-dim hover:text-gold mt-4 inline-flex min-h-6 items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-400"
                  >
                    {c.visitSite}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-7">
          <InternalCta
            service="website"
            location="section"
            href={screenPath("work")}
            label={c.portfolioAll}
          />
        </div>
      </Section>

      <Section title={page.why.title}>
        <CardGrid items={page.why.items} columns={2} />
      </Section>

      {/*
        The address is read from `lib/site.ts` — the same source the Contact
        screen and the Organization schema use. One place, so the three can
        never drift into three different NAPs.
      */}
      <Section title={page.local.title}>
        <div className="mt-5 grid gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div className="flex flex-col gap-4">
            <p className={`${BODY} max-w-[62ch]`}>{page.local.body1}</p>
            <p className={`${BODY} max-w-[62ch]`}>{page.local.body2}</p>
          </div>
          <address className="border-ink-line text-ivory-dim shrink-0 border-l pl-6 text-[0.88rem] leading-relaxed not-italic md:max-w-[22rem]">
            <span className="text-ivory block font-medium tracking-tight">
              {contact.company}
            </span>
            <span className="mt-2 block">{contact.street}</span>
            <span className="block">
              {contact.city}, {t.contact.region}
            </span>
            <span className="block">{contact.country}</span>
            <Link
              href={screenPath("contact")}
              onClick={() =>
                trackEvent("seo_service_cta_click", {
                  service: "website",
                  page_path: landingPath("website"),
                  cta_location: "section",
                  destination_type: "internal",
                })
              }
              className="text-ivory-dim hover:text-gold mt-4 inline-flex min-h-6 items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-400"
            >
              {c.contactPage}
              <span aria-hidden="true">→</span>
            </Link>
          </address>
        </div>
      </Section>

      <Faq items={page.faq.items} />
    </LandingShell>
  );
}
