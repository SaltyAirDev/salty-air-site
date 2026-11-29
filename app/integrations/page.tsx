import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { FaqJsonLd, type FaqItem } from "@/components/seo/FaqJsonLd";
import { SystemGroups } from "@/components/site/Systems";
import { PlaceholderCard } from "@/components/site/PlaceholderCard";
import { Button } from "@/components/ui/Button";
import { firstNinetyDays, supportCommitments } from "@/lib/offers";
import { commonSeams, integrationModes } from "@/lib/systems";
import {
  AUDIT_CTA,
  AUDIT_OFFER,
  AUDIT_TURNAROUND,
  BACK_OFFICE_PATH,
  MARKETING_PATH,
  MARKETING_WORKSTREAM_ENABLED,
  QUOTED_AFTER_AUDIT,
  SERVICE_TYPE,
  SHS_NAME,
  SITE_URL,
  TALK_FIRST_CTA,
} from "@/lib/site";

/**
 * Workstream one: the AI back office.
 *
 * This URL used to be the integrations page and /embedded was a second page
 * about who keeps it alive. They were the same sale told twice, so /embedded
 * folded in here (308 in next.config.mjs) and its best parts live in the
 * "Keep it running" section below. Both FAQs merged; the duplicates went.
 *
 * The offer is the outcome, not the technology: calls answered, follow-up
 * sent, work found, home on time.
 */

const PATH = BACK_OFFICE_PATH;
const TITLE = "AI Back Office & Software Integration for Trades";
const DESCRIPTION =
  "Missed-call text-back, answering, intake, and follow-up — built on the software you already pay for. Housecall Pro, Jobber, ServiceTitan, Procore, QuickBooks. Starts with a $499 audit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  keywords: [
    "ai back office for trades",
    "missed call text back",
    "ai answering for home services",
    "contractor software integration",
    "Housecall Pro integration",
    "Jobber integration",
    "ServiceTitan integration",
    "QuickBooks integration for contractors",
  ],
  openGraph: {
    title: `${TITLE} | Salty Air`,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    type: "website",
    siteName: "Salty Air",
  },
};

/** How a project actually runs, once the audit has said what to do. */
const steps = [
  {
    label: "Step one",
    heading: "Map the stack",
    items: [
      "Every system in the business written down: what it does, who uses it, what it costs",
      "The path a job takes from first ring to paid invoice, traced through each tool it passes",
      "The handoffs that are currently a person retyping something",
      "A ranked list of the seams worth closing, and the ones not worth touching yet",
    ],
  },
  {
    label: "Step two",
    heading: "Connect and set up",
    items: [
      "Integrations built between the systems you keep, in accounts in your name",
      "Missing pieces — answering, follow-up, a real CRM — set up and wired in on the way",
      "One record of a job, shared by the systems that need it, instead of four partial ones",
      "Documented as we go, so your office can see what moves where",
    ],
  },
  {
    label: "Step three",
    heading: "Build what is left",
    items: [
      "Where no product fits, we write the thing: real code, versioned, source yours",
      "Reporting that joins the field system and the ledger without a manual export",
      "Changes as the business changes — new trade, new crew, new software",
      "Hand off, or keep us on to run it",
    ],
  },
];

/**
 * The merged FAQ. The /embedded page's "what does embedded mean", "how is this
 * different from an agency", "do I need the audit first" and "is there a
 * contract" questions came across; its duplicate price and ownership answers
 * were already here and were dropped rather than asked twice.
 */
const faqItems: FaqItem[] = [
  {
    q: "Do I have to switch off Housecall Pro, Jobber, or ServiceTitan?",
    a: "No, and that is the whole point. You are already paying for those and your crews already know them. We build around the system you dispatch or book from rather than replacing it. The same goes for Procore, QuickBooks, and whatever CRM you landed on.",
  },
  {
    q: "What counts as an integration?",
    a: "Anything that stops a person being the wire between two systems. A web lead that becomes a job in dispatch without retyping. A phone call that shows the customer's history before you pick up. Job costs that land in the ledger coded correctly. A single report that reads from the field system and accounting at once.",
  },
  {
    q: "What if the system I use has no integration available?",
    a: "Then we look at what it does expose — an API, a webhook, a scheduled export, an inbox — and build against that. If a system genuinely cannot be connected safely, we will tell you that and say what it would cost to move off it, rather than pretending otherwise.",
  },
  {
    q: "Do you build custom software, or only connect things?",
    a: "Both. Connecting is first because it is cheaper and uses what you already own. When the work is specific enough that no product covers it, we build it as real code in your accounts, documented, with the source yours to keep or hand to someone else.",
  },
  {
    q: "How is this different from hiring an agency?",
    a: "An agency takes a brief and returns a deliverable. We work inside the business, with your people, on your accounts, and we decide what to build with you rather than waiting to be told. There is no account manager in the middle and no change-request form.",
  },
  {
    q: "Who owns what you build?",
    a: "You do. Everything is built in accounts in your name, with the source and the documentation handed over. If we part ways, the stack keeps running and you keep the keys.",
  },
  {
    q: "Is there a contract or a lock-in on the ongoing support?",
    a: "It is monthly. What gets built is yours, documented, in accounts you own. If you stop, the stack keeps running on your accounts and another team can pick it up.",
  },
  {
    q: `What does the ${AUDIT_OFFER} have to do with this?`,
    a: `It is how this work starts. One working session on the systems and how work moves between them, then written findings within ${AUDIT_TURNAROUND}: your inventory, every place data gets retyped, and the fixes worth making first. The build is quoted off those findings, so the number describes real work instead of a package.`,
  },
];

export default function BackOfficePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "AI back office and systems integration",
        description: DESCRIPTION,
        serviceType: SERVICE_TYPE,
        provider: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}${PATH}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "AI back office",
            item: `${SITE_URL}${PATH}`,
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
        <PageHero
          eyebrow="Workstream one"
          headline="Your software already knows this. It just isn’t"
          headlineAccent="talking."
          sub="Calls answered, intake landing where the office already works, follow-up going out on its own. Built on the systems you already pay for, with whatever is missing set up on the way in."
          primaryCta={AUDIT_CTA}
          secondaryCta={TALK_FIRST_CTA}
        />

        {/* The problem, in symptoms rather than vocabulary */}
        <Section tone="sand">
          <Eyebrow>Where the work falls through</Eyebrow>
          <Heading>Nobody buys software hoping to become the integration.</Heading>
          <Lede>
            Every system in your business was bought to fix one thing, and it
            probably does. The cost is in the gaps between them — which is where
            somebody in your office spends their day, copying a job from one
            screen into another.
          </Lede>

          <ul className="mt-10 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {commonSeams.map((seam) => (
              <li
                key={seam}
                className="py-5 font-sans text-[15px] leading-relaxed text-body"
              >
                {seam}
              </li>
            ))}
          </ul>
        </Section>

        {/* Connect / set up / build */}
        <Section>
          <Eyebrow>What we do about it</Eyebrow>
          <Heading>Connect. Set up. Build what is left.</Heading>
          <Lede>
            In that order, on purpose. Connecting what you own is the cheapest
            fix available, and most businesses have never had anyone do it.
            Building comes last, when the work is specific enough to deserve it.
          </Lede>

          <ol className="mt-12 flex flex-col">
            {integrationModes.map((mode, i) => (
              <li
                key={mode.title}
                className="border-t border-primary/15 py-7 first:pt-0 first:border-t-0"
              >
                <span className="label-caps font-sans text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading font-bold text-xl text-ink">
                  {mode.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                  {mode.desc}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {/* The systems themselves */}
        <Section tone="sand" id="systems">
          <Eyebrow>What we connect</Eyebrow>
          <Heading>The systems already on your card statement.</Heading>
          <Lede>
            These are the stacks we work in day to day. If something you run is
            not listed, say what it is — the question is what it exposes, not
            whether we have seen the logo before.
          </Lede>

          <div className="mt-10">
            <SystemGroups />
          </div>
        </Section>

        {/* How a project runs */}
        <Section>
          <Eyebrow>How a project runs</Eyebrow>
          <Heading>Map it, connect it, then build what is left.</Heading>
          <Lede>
            Small pieces that go live and get used, not a six-month project with
            a launch date. The first thing we touch is usually whatever is
            losing you the most work.
          </Lede>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {steps.map((step) => (
              <div
                key={step.label}
                className="rounded-2xl border border-primary/15 bg-white p-7"
              >
                <span className="label-caps font-sans text-primary/60">
                  {step.label}
                </span>
                <h3 className="mt-2 font-heading font-bold text-lg text-ink">
                  {step.heading}
                </h3>
                <ul className="mt-4 flex flex-col gap-3 font-sans text-[15px] leading-relaxed text-body">
                  {step.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 shrink-0 h-1.5 w-1.5 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Keep it running — the best of the old /embedded page */}
        <Section tone="sand" id="keep-it-running">
          <Eyebrow>Keep it running</Eyebrow>
          <Heading>Somebody has to own the software. That somebody is us.</Heading>
          <Lede>
            A system nobody owns quietly stops working. Seasons turn, crews
            change, vendors push updates, and the thing that answered your phone
            in March is answering nothing by August. So the work does not end at
            go-live: we stay in the business monthly and keep it alive.
          </Lede>

          <div className="mt-12 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {supportCommitments.map((item) => (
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

          <h3 className="mt-14 font-heading font-bold text-xl text-ink">
            What the first ninety days look like
          </h3>
          <p className="mt-3 font-sans text-[15px] leading-relaxed text-body">
            Every business is different, so the order shifts. The shape does
            not: learn it, connect what is already there, then build what is
            left while we keep the rest running.
          </p>

          <ol className="mt-8 flex flex-col gap-5">
            {firstNinetyDays.map((stage) => (
              <li
                key={stage.label}
                className="rounded-2xl border border-primary/15 bg-white p-7"
              >
                <span className="label-caps font-sans text-primary/60">
                  {stage.label}
                </span>
                <h4 className="mt-2 font-heading font-bold text-lg text-ink">
                  {stage.heading}
                </h4>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                  {stage.desc}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {/* The price boundary */}
        <Section>
          <Eyebrow>What it costs</Eyebrow>
          <Heading>One price published: the audit.</Heading>
          <Lede>
            The {AUDIT_OFFER} is the only figure on this site. It buys the map:
            every system, every handoff, and a ranked list of what to fix first.
            This work is {QUOTED_AFTER_AUDIT.toLowerCase()}, because a number
            before it would be a guess. No packages, no tiers, and no
            &ldquo;starting at&rdquo; hiding further down the page.
          </Lede>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={AUDIT_CTA.href} variant="primary">
              {AUDIT_CTA.label}
            </Button>
            <Button href="/pricing" variant="outline">
              See the full ladder
            </Button>
          </div>
        </Section>

        {/* Proof */}
        <Section tone="sand">
          <Eyebrow>Proof</Eyebrow>
          <Heading>A stack we built and still run.</Heading>
          <Lede>
            {SHS_NAME} is our own home services company. We built and run its
            back office — missed-call text-back and AI answering on Quo, web
            leads into Housecall Pro, estimate follow-up, review requests, and
            the scheduling. The case study lists what was built and nothing we
            haven&rsquo;t measured.
          </Lede>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/case-studies/salty-home-services" variant="primary">
              Read the case study
            </Button>
            {MARKETING_WORKSTREAM_ENABLED && (
              <Button href={MARKETING_PATH} variant="quiet">
                The other workstream &rarr;
              </Button>
            )}
          </div>

          <div className="mt-10">
            <PlaceholderCard>
              Second back office story, coming when it&rsquo;s real.
            </PlaceholderCard>
          </div>
        </Section>

        <Faq
          items={faqItems}
          eyebrow="Back office questions"
          heading="What owners ask first."
        />

        <CtaBand
          sub={`Start with the ${AUDIT_OFFER} and you'll have the map of your own stack, or book a call and describe it to us first.`}
        />
      </Shell>
    </>
  );
}
