import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { PlaceholderCard } from "@/components/site/PlaceholderCard";
import { Button } from "@/components/ui/Button";
import {
  AUDIT_OFFER,
  BACK_OFFICE_PATH,
  MARKETING_PATH,
  MARKETING_WORKSTREAM_ENABLED,
  SHS_URL,
  SITE_URL,
  SLOGAN,
  TALK_FIRST_CTA,
} from "@/lib/site";

const PATH = "/case-studies/salty-home-services";
const TITLE = "Case Study: Salty Home Services";
const DESCRIPTION =
  "We built and run the back office and systems for Salty Home Services, a Utah home services company. What we built, and how the same work applies to your shop.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    title: `${TITLE} | Salty Air`,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    type: "article",
    siteName: "Salty Air",
  },
};

/**
 * Verifiable facts only. No response times, no close rates, no hours
 * reclaimed — nothing here is measured, so nothing here is claimed.
 *
 * Grouped the way the offer is now: the back office, then the marketing. This
 * page is also the one place on the site where the Utah wording stays — it is
 * a fact about a named company, not a service-area claim.
 */
const backOffice = [
  {
    title: "Missed-call text-back & AI answering",
    desc: "Built on Quo. Calls that aren't picked up get an immediate text back; the AI line answers and takes the job details when nobody is free.",
  },
  {
    title: "Lead form into Housecall Pro",
    desc: "Web leads land directly in Housecall Pro with the job details attached, so dispatch works from one list.",
  },
  {
    title: "Estimate follow-up",
    desc: "Sent estimates are followed up on a schedule rather than waiting for someone to remember them.",
  },
  {
    title: "Scheduling",
    desc: "Jobs, crews, and customer records kept in one calendar rather than spread across text threads.",
  },
];

const marketing = [
  {
    title: "SEO website",
    desc: "saltyhomeservices.co — built to be found for the work the shop wants, and wired into the same intake the back office runs on.",
  },
  {
    title: "Review requests",
    desc: "Completed jobs trigger a review request to the customer, off the back office rather than out of a separate tool.",
  },
];

export default function CaseStudyPage() {
  return (
    <Shell>
      <PageHero
        eyebrow={SLOGAN}
        headline="A stack we built, and still"
        headlineAccent="run."
        sub="Salty Home Services is our own home services company, in Utah. Its phone, intake, follow-up, reviews, scheduling, and site are all work we did — and work we keep running."
        primaryCta={{ label: "Visit saltyhomeservices.co", href: SHS_URL }}
        secondaryCta={TALK_FIRST_CTA}
      />

      {/* Context */}
      <Section tone="sand">
        <Eyebrow>The context</Eyebrow>
        <Heading>Our own shop, with one phone and no office.</Heading>
        <Lede>
          Salty Home Services is our own home services company, operating in
          Utah. The admin load was the usual one: calls arriving while the crew
          was on a job, estimates waiting on a follow-up nobody owned, reviews
          never asked for, and a schedule living across text threads.
        </Lede>
        <p className="mt-5 font-sans text-[17px] leading-relaxed text-body">
          We connected what it already paid for, set up what was missing, and
          now run the result. What&rsquo;s listed below is what was built and is
          live. There are no performance figures on this page, because
          publishing numbers we haven&rsquo;t measured would make the rest of it
          worth less.
        </p>
      </Section>

      {/* What was built — the back office */}
      <Section>
        <Eyebrow>What was built</Eyebrow>
        <Heading>The back office.</Heading>
        <Lede>
          Everything that happens between the first ring and the paid invoice.
        </Lede>

        <div className="mt-10 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
          {backOffice.map((item) => (
            <div key={item.title} className="py-6">
              <h3 className="font-heading font-bold text-lg text-ink">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 font-heading font-bold tracking-tight text-[1.75rem] md:text-[2.25rem] leading-[1.15] text-ink">
          And the marketing.
        </h2>
        <p className="mt-4 font-sans text-[17px] leading-relaxed text-body">
          The half that brings the work in, pointed back at the same intake.
        </p>

        <div className="mt-10 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
          {marketing.map((item) => (
            <div key={item.title} className="py-6">
              <h3 className="font-heading font-bold text-lg text-ink">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why it matters */}
      <Section tone="sand">
        <Eyebrow>Why it matters to you</Eyebrow>
        <Heading>You&rsquo;re not the pilot customer.</Heading>
        <Lede>
          This is the same stack, built by the same team, in a business that
          dispatches every day. We didn&rsquo;t hand it over and leave — we
          still run it, which is exactly what the ongoing support is.
        </Lede>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button href={BACK_OFFICE_PATH} variant="primary">
            How we connect a stack
          </Button>
          {MARKETING_WORKSTREAM_ENABLED && (
            <Button href={MARKETING_PATH} variant="outline">
              The marketing side
            </Button>
          )}
          <Button href={`${BACK_OFFICE_PATH}#keep-it-running`} variant="quiet">
            How it stays alive &rarr;
          </Button>
        </div>

        <div className="mt-12">
          <PlaceholderCard>
            More work, when it&rsquo;s real. This is the only engagement we can
            point at today, and we would rather leave the slot empty than fill
            it with somebody else&rsquo;s logo.
          </PlaceholderCard>
        </div>
      </Section>

      <CtaBand
        sub={`Want the same thing running on your shop? Start with the ${AUDIT_OFFER}, or book a call.`}
      />
    </Shell>
  );
}
