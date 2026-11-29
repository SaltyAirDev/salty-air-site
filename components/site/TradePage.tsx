import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/Button";
import { backOfficeSystems } from "@/lib/offers";
import { trades, tradeHref, GC_LABEL, GC_PATH, type Trade } from "@/lib/trades";
import {
  AUDIT_CTA,
  AUDIT_OFFER,
  BACK_OFFICE_PATH,
  SERVICE_TYPE,
  SITE_URL,
  SLOGAN,
  TALK_FIRST_CTA,
} from "@/lib/site";

/**
 * The trade page, shared by every top-level trade route.
 *
 * Each trade is its own static route (`app/electricians/`, `app/plumbers/`,
 * …) rather than one dynamic `[trade]` segment, because the pages now sit at
 * the root and a root-level dynamic segment would shadow every other URL on
 * the site. The content still comes from `lib/trades.ts`, so adding a trade is
 * an entry there plus a four-line route file.
 *
 * The hero photograph is gone with the rest of the deck chrome — `trade.image`
 * and `trade.imageAlt` are still in the data, unused, pending the phase-2
 * decision on photography.
 */

/** Title, description, canonical and OG for one trade. */
export function tradeMetadata(trade: Trade): Metadata {
  const canonical = `${SITE_URL}${tradeHref(trade.slug)}`;
  return {
    title: trade.title,
    description: trade.description,
    alternates: { canonical },
    openGraph: {
      title: `${trade.title} | Salty Air`,
      description: trade.description,
      url: canonical,
      type: "website",
      siteName: "Salty Air",
    },
  };
}

export function TradePageView({ trade }: { trade: Trade }) {
  const others = trades.filter((t) => t.slug !== trade.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: trade.title,
        description: trade.description,
        serviceType: SERVICE_TYPE,
        provider: { "@id": `${SITE_URL}/#organization` },
        audience: { "@type": "BusinessAudience", audienceType: trade.label },
        url: `${SITE_URL}${tradeHref(trade.slug)}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: trade.label,
            item: `${SITE_URL}${tradeHref(trade.slug)}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Shell>
        {/* The brand line stays the eyebrow; the trade line is the subhead. */}
        <PageHero
          eyebrow={SLOGAN}
          headline={trade.headline}
          headlineAccent={trade.headlineAccent}
          sub={trade.sub}
          primaryCta={AUDIT_CTA}
          secondaryCta={TALK_FIRST_CTA}
        />

        {/* Connect first — the systems we set up are what comes out of it */}
        <Section>
          <Eyebrow>Connect first</Eyebrow>
          <Heading>
            We start with the systems {trade.label.toLowerCase()} already pay
            for, not another app to log into.
          </Heading>
          <Lede>
            Housecall Pro or Jobber, the phone line, the CRM, QuickBooks, the
            website form — you already pay for all of it. We wire them together
            so a lead becomes a job without anyone retyping it, then set up
            whatever is genuinely missing.
          </Lede>
          <p className="mt-5 font-sans text-[17px] leading-relaxed text-body">
            That order matters. Software handed to a busy shop with a login and
            a tutorial does not get used. Systems built around how you already
            dispatch, by people who watched you do it, do.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={BACK_OFFICE_PATH} variant="primary">
              How we connect a stack
            </Button>
            <Button href={AUDIT_CTA.href} variant="outline">
              What the {AUDIT_OFFER} covers
            </Button>
          </div>
        </Section>

        {/* Where the work leaks out */}
        <Section tone="sand">
          <Eyebrow>Where the work leaks out</Eyebrow>
          <Heading>Sound familiar?</Heading>

          <ul className="mt-10 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {trade.leaks.map((leak) => (
              <li
                key={leak}
                className="py-5 font-sans text-[15px] leading-relaxed text-body"
              >
                {leak}
              </li>
            ))}
          </ul>
        </Section>

        {/* What we build for this trade */}
        <Section>
          <Eyebrow>What we build</Eyebrow>
          <Heading>
            The back office, set up for {trade.label.toLowerCase()}.
          </Heading>
          <Lede>What a connected stack ends up doing for a shop like yours.</Lede>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {trade.built.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-primary/15 bg-white p-7"
              >
                <h3 className="font-heading font-bold text-lg text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-body">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 border-t border-primary/15 pt-8 font-sans text-[15px] leading-relaxed text-body">
            The full back office we build and connect:{" "}
            {backOfficeSystems.map((i) => i.title).join(" · ")}.
          </p>
          <p className="mt-6">
            <Button href={`${BACK_OFFICE_PATH}#keep-it-running`} variant="quiet">
              See the first 30, 60, and 90 days &rarr;
            </Button>
          </p>
        </Section>

        {/* Other industries */}
        <Section tone="sand">
          <Eyebrow>Other industries</Eyebrow>
          <Heading>We do this for the rest of them too.</Heading>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={tradeHref(other.slug)}
                className="rounded-xl border border-primary/25 bg-white px-4 py-2 font-sans font-medium text-[15px] text-primary transition-colors hover:bg-primary hover:text-white"
              >
                {other.label}
              </Link>
            ))}
            <Link
              href={GC_PATH}
              className="rounded-xl border border-primary/25 bg-white px-4 py-2 font-sans font-medium text-[15px] text-primary transition-colors hover:bg-primary hover:text-white"
            >
              {GC_LABEL}
            </Link>
          </div>
        </Section>

        <CtaBand
          sub={`${trade.sub.split(". ")[0]}. Start with the ${AUDIT_OFFER}, or book a call and we'll talk through your stack.`}
        />
      </Shell>
    </>
  );
}
