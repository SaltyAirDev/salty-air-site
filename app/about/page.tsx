import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { TeamPhoto } from "@/components/site/TeamPhoto";
import { Button } from "@/components/ui/Button";
import { valuePillars } from "@/lib/offers";
import {
  AUDIT_OFFER,
  AUDIT_TURNAROUND,
  BACK_OFFICE_PATH,
  MARKETING_PATH,
  MARKETING_WORKSTREAM_ENABLED,
  SITE_URL,
  SLOGAN,
  STORY_BODY,
  STORY_HEADING,
  SHS_NAME,
  SHS_URL,
} from "@/lib/site";

const TITLE = "About Salty Air & How We Work";
const DESCRIPTION =
  "Salty Air builds the AI back office for trades, home services and local service businesses — and the marketing that feeds it. Who we serve, and how an engagement runs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `${TITLE} | Salty Air`,
    description: DESCRIPTION,
    url: `${SITE_URL}/about`,
    type: "website",
    siteName: "Salty Air",
  },
};

/** How we work, stated as commitments rather than adjectives. */
const principles = [
  {
    title: "We come to you",
    desc: "Engagements start with our team in your business — on the phones, in the dispatch board, in the plan room, in the estimate folder. You should never have to explain your business twice.",
  },
  {
    title: "We use what you already pay for",
    desc: "Connecting the systems you own is the cheapest fix available, so it comes first. We only set up something new when there is a real gap, and we only build custom when nothing fits.",
  },
  {
    title: "You own everything",
    desc: "Systems get built in accounts in your name, documented as we go, with the source yours. The domain and the profiles stay yours too. If we part ways, the stack keeps running and you keep the keys.",
  },
  {
    title: "No numbers we haven't measured",
    desc: "There are no case-study metrics, testimonials, or client logos on this site, because none of them have been earned yet. When they are, they go up with the engagement named.",
  },
];

const engagement = [
  {
    t: "Start with the audit",
    d: `The ${AUDIT_OFFER} is the normal first step. One working session on every system in the business and how work moves between them, then written findings within ${AUDIT_TURNAROUND}. Yours either way.`,
  },
  {
    t: MARKETING_WORKSTREAM_ENABLED
      ? "Then the back office, or the marketing"
      : "Then the back office",
    d: MARKETING_WORKSTREAM_ENABLED
      ? "The findings say which of the two is costing you more. The AI back office answers the phone and moves the work; the marketing and SEO brings more of it in. Quoted off the findings, not off a price list."
      : "The work the audit found, done: calls answered, intake landing where the office already works, follow-up going out on its own, and custom builds where nothing off the shelf fits. Quoted off the findings, not off a price list.",
  },
  {
    t: "Then we keep it running",
    d: "A system nobody owns quietly stops working, so the work does not end at go-live. We stay in the business monthly — monitoring, fixes, changes as the business changes, and the vendor calls off your plate.",
  },
];

export default function AboutPage() {
  return (
    <Shell>
      <PageHero
        eyebrow={SLOGAN}
        headline="We run one of these businesses too. That’s the whole"
        headlineAccent="pitch."
        sub="Salty Air builds the back office that answers the phone and moves the work, and the marketing that feeds it. We did it for our own home services company first. This is how that works for yours."
        primaryCta={{ label: "Get in touch", href: "/contact" }}
        secondaryCta={{ label: "See the back office", href: BACK_OFFICE_PATH }}
      />

      {/* The shop we run */}
      <Section tone="sand">
        <Eyebrow>Who you&rsquo;d be working with</Eyebrow>
        <Heading>{STORY_HEADING}</Heading>
        <div className="mt-6 flex flex-col gap-5 font-sans text-[17px] md:text-lg leading-relaxed text-body">
          {STORY_BODY.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-8">
          <Button href={SHS_URL} variant="quiet">
            Visit {SHS_NAME} &rarr;
          </Button>
        </p>
      </Section>

      {/* Who we serve */}
      <Section>
        <Eyebrow>Who we serve</Eyebrow>
        <Heading>Trades, home services, GCs — and the shop next door.</Heading>
        <Lede>
          Electricians, plumbers, HVAC contractors, handymen, roofers, and
          landscapers — from an owner-operator with one truck to a shop running
          several crews. And construction general contractors and specialty
          subs, where the stack is bigger and messier and a job runs for months.
        </Lede>
        <p className="mt-5 font-sans text-[17px] leading-relaxed text-body">
          Restaurants and other local service businesses too: if the phone and
          the follow-up run the business, the leaks are the same ones. The
          common thread is that the software has become somebody&rsquo;s second
          job, usually the owner&rsquo;s. A small amount of inbound work outside
          those audiences is handled case by case on the Other Work page.
        </p>
      </Section>

      {/* Four things you can hold us to */}
      <Section tone="sand">
        <Eyebrow>How we work</Eyebrow>
        <Heading>Four things you can hold us to.</Heading>

        <div className="mt-12 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
          {principles.map((item) => (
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

      {/* How engagements work */}
      <Section>
        <Eyebrow>How engagements work</Eyebrow>
        <Heading>
          {MARKETING_WORKSTREAM_ENABLED
            ? "Audit, then back office or marketing, then keep it running."
            : "Audit, then the back office, then keep it running."}
        </Heading>

        <ol className="mt-12 flex flex-col">
          {engagement.map((step, i) => (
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

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button href={BACK_OFFICE_PATH} variant="primary">
            See the back office
          </Button>
          {MARKETING_WORKSTREAM_ENABLED && (
            <Button href={MARKETING_PATH} variant="outline">
              And the marketing
            </Button>
          )}
          <Button href="/case-studies/salty-home-services" variant="quiet">
            See the case study &rarr;
          </Button>
        </div>
      </Section>

      {/* What we actually sell, in three lines */}
      <Section tone="sand">
        <Eyebrow>What we sell</Eyebrow>
        <Heading>Three things, in this order.</Heading>

        <ol className="mt-12 flex flex-col">
          {valuePillars.map((pillar, i) => (
            <li
              key={pillar.title}
              className="border-t border-primary/15 py-6 first:pt-0 first:border-t-0"
            >
              <span className="label-caps font-sans text-primary/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-heading font-bold text-lg text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                {pillar.desc}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why it reads this way */}
      <Section>
        <Eyebrow>Why it reads this way</Eyebrow>
        <Heading>No translation layer.</Heading>
        <Lede>
          You won&rsquo;t spend the first call explaining what a service area
          is, why a panel upgrade quote is worth chasing, or what happens to a
          change order that nobody priced. Our team works in these businesses,
          not around them.
        </Lede>
        <p className="mt-5 font-sans text-[17px] leading-relaxed text-body">
          And you won&rsquo;t get a deck full of numbers borrowed from somebody
          else&rsquo;s industry. If a figure isn&rsquo;t measured, it
          isn&rsquo;t published here.
        </p>
      </Section>

      {/* Optional, off by default — the one photo slot on the site, and it is
          deliberately not on the homepage. See components/site/TeamPhoto.tsx. */}
      <TeamPhoto />

      <CtaBand sub="If the stack sounds like yours, there's a good chance the fix is the same one." />
    </Shell>
  );
}
