import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { FaqJsonLd, type FaqItem } from "@/components/seo/FaqJsonLd";
import { Button } from "@/components/ui/Button";
import { offers } from "@/lib/offers";
import {
  AUDIT_CTA,
  AUDIT_OFFER,
  AUDIT_PRICE,
  AUDIT_TURNAROUND,
  MARKETING_WORKSTREAM_ENABLED,
  QUOTED_AFTER_AUDIT,
  SITE_URL,
  SLOGAN,
  TALK_FIRST_CTA,
} from "@/lib/site";

const TITLE = "Pricing";
const DESCRIPTION =
  "One published price: the $499 Integration Audit. The workstreams behind it are quoted after the audit — no packages, no tiers, no monthly bands.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: `${TITLE} | Salty Air`,
    description: DESCRIPTION,
    url: `${SITE_URL}/pricing`,
    type: "website",
    siteName: "Salty Air",
  },
};

const faqItems: FaqItem[] = [
  {
    q: "Why is the audit the only price on this page?",
    a: "Because any other number here would be made up. What the work costs depends on how many systems are in play, what they expose, and how much of it is new. The audit produces a scope, and the scope produces a number you can hold us to.",
  },
  {
    q: "What am I actually buying with the audit?",
    a: `A map of your own stack. One working session on every system in the business and how work moves between them, then written findings within ${AUDIT_TURNAROUND}: your inventory, every place data gets retyped, and the fixes worth making first. You keep it either way.`,
  },
  {
    q: "What happens to the audit findings if I hire you?",
    a: "The audit is standalone work, paid up front, and the findings are yours regardless. If you go on to either workstream, we start from that document rather than charging you to discover the same things twice.",
  },
  {
    q: MARKETING_WORKSTREAM_ENABLED
      ? "What is the difference between the two workstreams?"
      : "What is the difference between the build and the ongoing support?",
    a: MARKETING_WORKSTREAM_ENABLED
      ? "The AI back office is what happens after the first ring: answering, intake, follow-up, and the systems you already pay for talking to each other. Marketing & SEO is the other end of the pipe — the site, the local search basics, and the reviews that bring work in. Both are quoted after the audit, and the findings say which to do first."
      : "The back office work is a scope: the fixes the audit found, done, then handed over. The ongoing support is monthly — we stay in the business, keep it running, and keep shipping. Both are quoted after the audit.",
  },
  {
    q: "What do I need to have in place first?",
    a: "Whatever you already run. If that is Housecall Pro or Procore and QuickBooks, ideal. If it is a notebook, a group text, and an inbox, say so on the call — that is a normal starting point and it changes the plan, not the welcome.",
  },
  {
    q: "Is there a contract or a lock-in?",
    a: "The ongoing support is monthly. What gets built is yours, documented, in accounts you own. If you stop, the stack keeps running and another team can pick it up.",
  },
];

export default function PricingPage() {
  return (
    <>
      <FaqJsonLd items={faqItems} />
      <Shell>
        <PageHero
          eyebrow={SLOGAN}
          headline="One published price, and no invented"
          headlineAccent="tiers."
          sub={`A ${AUDIT_OFFER} you can book right now. Everything after it is quoted off what the audit finds.`}
          primaryCta={AUDIT_CTA}
          secondaryCta={TALK_FIRST_CTA}
        />

        {/* The ladder, as one stacked list rather than a card wall. */}
        <Section tone="sand">
          <Eyebrow>The ladder</Eyebrow>
          <Heading>One rung with a figure on it.</Heading>

          <ol className="mt-12 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {offers.map((offer) => (
              <li key={offer.name} className="py-8">
                <span className="label-caps font-sans text-primary/60">
                  {offer.badge}
                </span>
                <h3 className="mt-2 font-heading font-bold text-xl text-ink">
                  {offer.name}
                </h3>
                {/* The audit's figure gets the display size; "Quoted after the
                    audit" is a sentence, so it is set smaller rather than
                    stretched to match. */}
                <p
                  className={
                    offer.price.startsWith("$")
                      ? "mt-3 font-heading font-bold text-4xl text-primary"
                      : "mt-3 font-heading font-bold text-xl text-primary"
                  }
                >
                  {offer.price}
                </p>
                <p className="mt-1 label-caps font-sans text-body/60">
                  {offer.period}
                </p>
                <p className="mt-4 font-sans text-[15px] leading-relaxed text-body">
                  {offer.desc}
                </p>
                <ul className="mt-4 flex flex-col gap-2.5 font-sans text-[15px] leading-relaxed text-body">
                  {offer.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 shrink-0 h-1.5 w-1.5 rounded-full bg-accent"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {offer.note && (
                  <p className="mt-4 font-sans text-sm leading-relaxed text-body/70">
                    {offer.note}
                  </p>
                )}
                <p className="mt-6">
                  <Button href={offer.cta.href} variant="quiet">
                    {offer.cta.label} &rarr;
                  </Button>
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 font-sans text-[15px] leading-relaxed text-body/80">
            That is the entire price list: {AUDIT_PRICE} for the audit, and
            &ldquo;{QUOTED_AFTER_AUDIT.toLowerCase()}&rdquo; for everything
            else. There is no setup fee, no tiered monthly table, and no
            &ldquo;starting at&rdquo; figure hiding further down the page.
          </p>
        </Section>

        <Section>
          <Eyebrow>What happens next</Eyebrow>
          <Heading>Three steps, nothing clever.</Heading>

          <ol className="mt-12 flex flex-col">
            {[
              {
                t: "Book",
                d: `Take the ${AUDIT_OFFER}, or book a call if you'd rather talk before paying anything.`,
              },
              {
                t: "Map the stack",
                d: "One working session on every system in the business and how work actually moves between them.",
              },
              {
                t: "Get the findings",
                d: `Written findings within ${AUDIT_TURNAROUND} — yours to run with, or the thing the work gets quoted from.`,
              },
            ].map((step, i) => (
              <li
                key={step.t}
                className="border-t border-primary/15 py-6 first:pt-0 first:border-t-0"
              >
                <span className="label-caps font-sans text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading font-bold text-lg text-ink">
                  {step.t}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                  {step.d}
                </p>
              </li>
            ))}
          </ol>

          <Lede>
            And if the findings say the fix is free, we will say that too.
          </Lede>
        </Section>

        <Faq items={faqItems} eyebrow="Pricing questions" heading="Before you book." />

        <CtaBand
          sub={`Start with the ${AUDIT_OFFER}, or get on a call first and we'll talk through what is in your stack.`}
        />
      </Shell>
    </>
  );
}
