import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { FaqJsonLd, type FaqItem } from "@/components/seo/FaqJsonLd";
import { Workstreams } from "@/components/site/Workstreams";
import { Button } from "@/components/ui/Button";
import { auditDeliverables } from "@/lib/offers";
import { GC_PATH, tradeHref } from "@/lib/trades";
import {
  AUDIT_CHECKOUT_URL,
  AUDIT_CREDIT_DAYS,
  AUDIT_NAME,
  AUDIT_OFFER,
  AUDIT_PATH,
  AUDIT_PRICE,
  AUDIT_SESSION,
  AUDIT_TURNAROUND,
  CALL_CTA,
  MARKETING_WORKSTREAM_ENABLED,
  SHS_NAME,
  SITE_URL,
} from "@/lib/site";

/**
 * The audit page: the one conversion target on the site, and the only place
 * the Stripe link appears.
 *
 * Two paths on purpose. The call is primary, because it is where we confirm
 * fit before anyone pays — a bad-fit buyer who checks out first costs more to
 * unwind than the $499 earns. Checkout sits under it for the owner who has
 * already decided and does not want a call to get started.
 *
 * Hard rules this page lives under: $499 is the only figure anywhere on it,
 * the work after the audit is "quoted after" with no ranges, the Salty Home
 * Services proof carries no metrics, and the slogan appears in the CTA band
 * rather than the hero.
 */

const TITLE = `${AUDIT_PRICE} ${AUDIT_NAME} for Trades & Local Service Businesses`;
const DESCRIPTION =
  "A $499 Integration Audit maps the software you pay for, finds where your team retypes data, and ranks what to fix first. For trades, GCs and local service businesses.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${AUDIT_PATH}` },
  keywords: [
    "integration audit",
    "contractor software audit",
    "tech stack audit for contractors",
    "ai back office audit",
    "connect Housecall Pro to QuickBooks",
    "Procore QuickBooks integration",
  ],
  openGraph: {
    title: `${TITLE} | Salty Air`,
    description: DESCRIPTION,
    url: `${SITE_URL}${AUDIT_PATH}`,
    type: "website",
    siteName: "Salty Air",
  },
};

/** How the engagement runs, start to finish. */
const steps = [
  {
    title: "Book a call",
    desc: "Twenty minutes. We ask what you run and what is breaking, and tell you honestly whether an audit is worth your money.",
  },
  {
    title: "Pay and schedule",
    desc: `${AUDIT_PRICE}, by card. Then we book the working session and send a short list of what to have handy.`,
  },
  {
    title: "The working session",
    desc: `${AUDIT_SESSION} with you and whoever actually runs the office. We screen share through the systems and follow one real job from first call to paid invoice.`,
  },
  {
    title: `Written findings, within ${AUDIT_TURNAROUND}`,
    desc: "The inventory, the map, and the ranked list of what to fix first — in writing, so you can hand it to anyone.",
  },
  {
    title: "Decide",
    desc: "Take the document and act on it yourself, or have us quote the work. Both are fine, and we mean that.",
  },
];

/**
 * FAQ. The credit question is answered here now that the terms are settled:
 * the audit fee comes off work signed within AUDIT_CREDIT_DAYS of the findings
 * — counted from the findings, not from payment. The ownership/IP language is
 * the one question still deliberately absent — it lives on /terms, pending
 * confirmation, and an unanswered question is better off the page than on it
 * as a placeholder.
 */
const faqItems: FaqItem[] = [
  {
    q: "Do we have to switch software?",
    a: "No. The whole point is to make what you already own work together. If something genuinely needs replacing we will say so, but that is not what we are looking for.",
  },
  {
    q: "What do you need from us?",
    a: "About ninety minutes of your time, read-only access to the systems where that is practical, and a recent invoice or two so we can follow one job end to end. We send a short list before the session.",
  },
  {
    q: "How long does it take?",
    a: `The working session is ${AUDIT_SESSION}. Written findings land within ${AUDIT_TURNAROUND} of it.`,
  },
  {
    q: `Is the ${AUDIT_PRICE} credited toward the work after?`,
    a: `Yes. If you sign for the work within ${AUDIT_CREDIT_DAYS} days of the findings landing, we credit the ${AUDIT_PRICE} toward it. If you do not, the document is still yours to keep and act on.`,
  },
  {
    q: "What does the work after the audit cost?",
    a: "We quote it after the audit. We do not publish a range, because a number given before we have seen your stack would be a guess.",
  },
  {
    q: "Is this only for trades?",
    a: "Trades and GCs are most of it, and the examples on this site are written in their language. Restaurants and other local service businesses have the same leaks, though — missed calls, slow follow-up, reviews nobody asks for — and the audit works the same way on them.",
  },
  {
    q: "What if the audit says we do not need you?",
    a: `Then that is what it will say, and you will have a document worth more than ${AUDIT_PRICE} either way. If the fix is to turn on something you already pay for, we would rather tell you that than sell you a project.`,
  },
];

const audiences = [
  {
    label: "Trades & home services",
    heading: "Electrical, plumbing, HVAC, roofing, landscaping, handyman",
    desc: "You are on Housecall Pro, Jobber, or ServiceTitan, with QuickBooks and a phone system that do not quite line up, and the same job gets typed in more than once.",
    links: [
      { label: "Electricians", href: tradeHref("electricians") },
      { label: "Plumbers", href: tradeHref("plumbers") },
      { label: "HVAC", href: tradeHref("hvac") },
    ],
  },
  {
    label: "Construction",
    heading: "General contractors and specialty subs",
    desc: "Your bids are in a spreadsheet, your projects are in Procore or Buildertrend, your money is in QuickBooks, and sub coordination happens in text messages.",
    links: [{ label: "General contractors", href: GC_PATH }],
  },
];

export default function AuditPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: AUDIT_NAME,
        serviceType: "Systems integration audit",
        provider: { "@id": `${SITE_URL}/#organization` },
        audience: {
          "@type": "BusinessAudience",
          audienceType:
            "Trade contractors, general contractors and local service businesses",
        },
        description:
          "A $499 audit that maps the software a business already pays for, identifies where data is retyped between systems, and ranks which fixes to make first.",
        url: `${SITE_URL}${AUDIT_PATH}`,
        offers: {
          "@type": "Offer",
          price: AUDIT_PRICE.replace("$", ""),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}${AUDIT_PATH}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: AUDIT_NAME,
            item: `${SITE_URL}${AUDIT_PATH}`,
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
      <FaqJsonLd items={faqItems} />
      <Shell>
        {/* The price is in the H1 so it is visible without scrolling on a
            phone — it is what qualifies the visitor. No slogan up here. */}
        <PageHero
          eyebrow="Start here"
          headline={`The ${AUDIT_PRICE} Integration`}
          headlineAccent="Audit"
          sub="One working session on every system in the business, then a written map of your own stack: what you pay for, where work falls between systems, and what to fix first."
          primaryCta={CALL_CTA}
          secondaryCta={{ label: `Pay ${AUDIT_PRICE} now`, href: AUDIT_CHECKOUT_URL }}
          footnote={`Twenty minutes on the call, and we will confirm it is a fit before you pay anything. Already decided? Pay the ${AUDIT_PRICE} below and we will schedule the working session.`}
        />

        {/* What the $499 buys */}
        <Section tone="sand">
          <Eyebrow>What you get</Eyebrow>
          <Heading>Five things, all of them in writing.</Heading>
          <Lede>
            The {AUDIT_OFFER} is a fixed piece of work with a fixed price. This
            is the whole of it.
          </Lede>

          <ol className="mt-12 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {auditDeliverables.map((item, i) => (
              <li key={item.title} className="py-6">
                <span className="label-caps font-sans text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading font-bold text-lg text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 font-heading font-semibold text-lg leading-snug text-ink">
            If the audit tells you the fix is to turn on something you are
            already paying for, that is what it will say. We would rather tell
            you that than sell you a project.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={CALL_CTA.href} variant="primary">
              {CALL_CTA.label}
            </Button>
            <Button href={AUDIT_CHECKOUT_URL} variant="outline">
              Pay {AUDIT_PRICE} now
            </Button>
          </div>
        </Section>

        {/* How it works */}
        <Section>
          <Eyebrow>How it works</Eyebrow>
          <Heading>A call, a working session, and a document in {AUDIT_TURNAROUND}.</Heading>

          <ol className="mt-12 flex flex-col">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="border-t border-primary/15 py-6 first:pt-0 first:border-t-0"
              >
                <span className="label-caps font-sans text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading font-bold text-lg text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Who it's for */}
        <Section tone="sand">
          <Eyebrow>Who this is for</Eyebrow>
          <Heading>Trade shops, contractors, and local service businesses.</Heading>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {audiences.map((audience) => (
              <div
                key={audience.label}
                className="flex flex-col rounded-2xl border border-primary/15 bg-white p-7"
              >
                <span className="label-caps font-sans text-primary/60">
                  {audience.label}
                </span>
                <h3 className="mt-2 font-heading font-bold text-lg text-ink">
                  {audience.heading}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-body">
                  {audience.desc}
                </p>
                <div className="mt-auto pt-6 flex flex-wrap gap-2.5">
                  {audience.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-xl border border-primary/25 px-4 py-2 font-sans font-medium text-[15px] text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-primary/15 bg-white p-7">
              <h3 className="font-heading font-bold text-lg text-ink">
                It is the right fit if
              </h3>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-body">
                You run a trade, home service, construction or local service
                business, you already run real software, and nobody on payroll
                owns it. It is probably not the right fit if you are
                pre-software, if you are happy with how everything runs, or if
                you want someone to pick a brand-new platform and migrate you
                onto it.
              </p>
            </div>
            <div className="rounded-2xl bg-seafoam/35 p-7">
              <h3 className="font-heading font-bold text-lg text-teal-deep">
                Most owners call us when
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5 font-sans text-[15px] leading-relaxed text-teal-deep/90">
                <li>You just bought a new platform and it is not landing</li>
                <li>
                  You opened another office and nothing scaled with it
                </li>
                <li>
                  Your ops person left and took the system knowledge with them
                </li>
                <li>You are trying not to make a big office hire</li>
              </ul>
            </div>
          </div>

          <ul className="mt-5 rounded-2xl bg-primary px-7 py-6 grid gap-3 md:grid-cols-3 font-sans text-[15px] text-white/90">
            <li>No new software to buy</li>
            <li>No long contract to start</li>
            <li>If the fix is free, we will tell you it is free</li>
          </ul>
        </Section>

        {/* After the audit — no figures of any kind in this section */}
        <Section>
          <Eyebrow>What happens after</Eyebrow>
          <Heading>
            {MARKETING_WORKSTREAM_ENABLED
              ? "Two workstreams. The findings say which comes first."
              : "We quote the work once we have seen the stack."}
          </Heading>
          <Lede>
            {MARKETING_WORKSTREAM_ENABLED
              ? "Most owners find there is work worth doing. It falls into one of two workstreams, and the findings say which one is costing you more right now."
              : "Most owners find there is work worth doing. We quote it off the findings — a scope with a named outcome, plus ongoing support if you want somebody on the hook once it is live."}
          </Lede>

          <div className="mt-10">
            <Workstreams />
          </div>

          <div className="mt-8 flex flex-col gap-4 font-sans text-[15px] leading-relaxed text-body">
            <p>
              We quote that <strong>after</strong> the audit, because quoting it
              before would be guessing. The {AUDIT_PRICE} is the only price we
              publish, and it stays that way on purpose.
            </p>
            <p>
              If you sign within {AUDIT_CREDIT_DAYS} days of the findings
              landing, we credit the {AUDIT_PRICE} toward the work — so the
              audit costs you nothing if it leads to work.
            </p>
            <p>
              And if the audit says the answer is to fix two settings and cancel
              a subscription, you will have that in writing and you can go do
              it.
            </p>
          </div>
        </Section>

        {/* Proof — a fact, with no metrics attached to it */}
        <Section tone="sand">
          <Eyebrow>Work we have done</Eyebrow>
          <Heading>A stack we built and still run.</Heading>
          <Lede>
            We built and run the back office and systems for {SHS_NAME}, our own
            home services company — AI answering and missed-call text-back, web
            leads into Housecall Pro, estimate follow-up, review requests, and
            their website. We did not advise on it. We built it, and we still
            run it.
          </Lede>
          <p className="mt-8">
            <Button href="/case-studies/salty-home-services" variant="primary">
              Read the case study
            </Button>
          </p>
        </Section>

        <Faq
          items={faqItems}
          eyebrow="Audit questions"
          heading="What owners ask before they book."
        />

        {/* The slogan's one appearance on this page */}
        <CtaBand
          sub={`${AUDIT_PRICE}. One working session. Written findings in ${AUDIT_TURNAROUND}. Not sure it is a fit? Book the call anyway — we will tell you.`}
          primaryCta={CALL_CTA}
          secondaryCta={{ label: `Pay ${AUDIT_PRICE} now`, href: AUDIT_CHECKOUT_URL }}
        />
      </Shell>
    </>
  );
}
