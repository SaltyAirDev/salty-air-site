import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { FaqJsonLd, type FaqItem } from "@/components/seo/FaqJsonLd";
import { PlaceholderCard } from "@/components/site/PlaceholderCard";
import { Button } from "@/components/ui/Button";
import {
  AUDIT_CTA,
  AUDIT_OFFER,
  AUDIT_TURNAROUND,
  BACK_OFFICE_PATH,
  IS_PRODUCTION,
  MARKETING_PATH,
  MARKETING_WORKSTREAM_ENABLED,
  QUOTED_AFTER_AUDIT,
  SERVICE_TYPE,
  SHS_NAME,
  SHS_URL,
  SITE_URL,
  TALK_FIRST_CTA,
} from "@/lib/site";

/**
 * Workstream two: the marketing and SEO that feeds the back office.
 *
 * The whole page sits behind `MARKETING_WORKSTREAM_ENABLED`, which is off
 * pending Romas's decision — with it off this route 404s, nothing links here,
 * and the sitemap omits it. Turning it on is one constant in lib/site.ts.
 *
 * Hard rule on this page: capabilities only. No prices, no rankings, no
 * traffic numbers, and no "page 1" anything.
 */

const TITLE = "Marketing & SEO for Trades and Local Service Businesses";
const DESCRIPTION =
  "A site that gets found, local search basics kept tidy, and reviews asked for — wired into the back office, not a separate inbox. Starts with a $499 audit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${MARKETING_PATH}` },
  keywords: [
    "marketing for trades",
    "seo for home services",
    "local seo for contractors",
    "google business profile for contractors",
    "review requests for home services",
    "marketing for local service businesses",
  ],
  openGraph: {
    title: `${TITLE} | Salty Air`,
    description: DESCRIPTION,
    url: `${SITE_URL}${MARKETING_PATH}`,
    type: "website",
    siteName: "Salty Air",
  },
};

/** Capabilities, stated as work we do. Not promises about what it returns. */
const capabilities = [
  {
    title: "A site built to be found, and to book",
    desc: "Pages for the work you actually want, written in the words customers use for it, loading fast on a phone. The enquiry form posts into the same system the office already works from — not into a second inbox nobody checks.",
  },
  {
    title: "Local search basics, kept current",
    desc: "The business profile filled in properly: categories, hours, service or menu details, photos, and the questions people actually ask. Then kept current, because a profile that went stale in March is a profile that stops showing up.",
  },
  {
    title: "Reviews, asked for automatically",
    desc: "The review request runs off the back office — when the job closes or the order goes out — rather than out of a separate tool with its own login. Same mechanism as the back office workstream, pointed at your profile.",
  },
  {
    title: "Simple ongoing content",
    desc: "A steady trickle of pages and updates about the work you do, so the site is not frozen at launch. No content mill, no fifty thin pages, no keyword soup.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "What does the marketing work cost?",
    a: `${QUOTED_AFTER_AUDIT}. The ${AUDIT_OFFER} is the only published price on this site. What the marketing takes depends on what you already have — a site that needs rebuilding is different work from one that needs pointing in the right direction — so the number comes out of the findings rather than a price table.`,
  },
  {
    q: "Who owns the site, the domain, and the accounts?",
    a: "You do, all of it. The domain stays in your name, the business profile stays in your account, the site is built in a repository and a host you own. If we part ways you keep everything and another team can pick it up.",
  },
  {
    q: "Do you promise rankings?",
    a: "No. Nobody can, and anybody who does is selling you something. We do the work — the site, the profile, the reviews, the content — and we tell you plainly what we did. You will not find a ranking claim or a traffic figure anywhere on this site.",
  },
  {
    q: "Why no numbers on this page?",
    a: "Because we have not measured them. The one site we can point at is the one we built and still run for our own home services company. It is listed as work we did, not as a result we achieved.",
  },
  {
    q: "Is the marketing required?",
    a: `No. The audit decides what comes first, and for plenty of businesses that is the back office — answering the phone is worth more than finding more people to not answer. Marketing is the other half when the leak is on the way in.`,
  },
  {
    q: "Can you just do the marketing and leave the systems alone?",
    a: "We would rather not, and the audit usually explains why: marketing that feeds an office with no follow-up just makes the leak bigger. If the back office is already sound, though, this workstream stands on its own.",
  },
];

export default function MarketingPage() {
  // Pending Romas's go/no-go. With the flag off this route does not exist at
  // all, rather than existing as a page we are not ready to show.
  if (!MARKETING_WORKSTREAM_ENABLED) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Marketing and SEO, done for you",
        description: DESCRIPTION,
        serviceType: SERVICE_TYPE,
        provider: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}${MARKETING_PATH}`,
        // No `offers` block on purpose: quoted after the audit, so there is no
        // price to publish here, not even a range.
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Marketing & SEO",
            item: `${SITE_URL}${MARKETING_PATH}`,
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
        {/* Preview-only banner. Production never renders this. */}
        {!IS_PRODUCTION && (
          <div className="bg-accent">
            <p className="max-w-3xl mx-auto px-6 md:px-8 pt-20 pb-4 font-sans text-sm font-semibold text-teal-deep">
              Preview note: this page is pending Romas&rsquo;s decision.
            </p>
          </div>
        )}

        <PageHero
          eyebrow="Workstream two"
          headline="The best shop in town is worth nothing if nobody can"
          headlineAccent="find it."
          sub="A site that gets found, the local search basics kept tidy, and reviews asked for — all of it pointed back into the office rather than into a second inbox. It starts with the same audit."
          primaryCta={AUDIT_CTA}
          secondaryCta={TALK_FIRST_CTA}
        />

        {/* The leak, from this end */}
        <Section tone="sand">
          <Eyebrow>The leak</Eyebrow>
          <Heading>Work that never reaches the phone.</Heading>
          <Lede>
            The back office fixes what happens after the first ring. This is the
            other end of the same pipe: the jobs and orders that never get as
            far as ringing.
          </Lede>

          <ul className="mt-10 flex flex-col divide-y divide-primary/15 border-y border-primary/15 font-sans text-[15px] leading-relaxed text-body">
            <li className="py-5">
              <strong className="font-semibold text-ink">
                The site nobody finds.
              </strong>{" "}
              Built once, never updated, and invisible for the work you actually
              want — so the only people who land on it already knew your name.
            </li>
            <li className="py-5">
              <strong className="font-semibold text-ink">
                Reviews never asked for.
              </strong>{" "}
              Years of happy customers and a profile that looks like a shop
              nobody uses, because asking was always somebody&rsquo;s job and
              never anybody&rsquo;s.
            </li>
            <li className="py-5">
              <strong className="font-semibold text-ink">
                Ads that don&rsquo;t talk to the office.
              </strong>{" "}
              Money going out, leads landing in a form somewhere, and nobody
              able to say which ones became work.
            </li>
          </ul>
        </Section>

        {/* What we do — capabilities, not promises */}
        <Section>
          <Eyebrow>What we do</Eyebrow>
          <Heading>Four pieces of work, plainly stated.</Heading>
          <Lede>
            These are capabilities, not promises. What we will do, not what it
            will return.
          </Lede>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {capabilities.map((item) => (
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

          <p className="mt-8 font-sans text-[15px] leading-relaxed text-body">
            What you will not find here: a ranking promise, a traffic figure, or
            a number we have not measured.{" "}
            <Button href={BACK_OFFICE_PATH} variant="quiet">
              The other workstream &rarr;
            </Button>
          </p>
        </Section>

        {/* Proof */}
        <Section tone="sand">
          <Eyebrow>Proof</Eyebrow>
          <Heading>One site we built, and still run.</Heading>
          <Lede>
            {SHS_NAME} is our own home services company. Its site is work we
            did, wired into the same intake the back office runs on — listed
            here as what was built, with no traffic or ranking figures, because
            none have been measured.
          </Lede>

          <p className="mt-8">
            <Button href={SHS_URL} variant="quiet">
              Visit saltyhomeservices.co &rarr;
            </Button>
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <PlaceholderCard>
              Second site and search story, coming when it&rsquo;s real.
            </PlaceholderCard>
            <PlaceholderCard>
              A measured result, published once we have measured one.
            </PlaceholderCard>
          </div>
        </Section>

        {/* How it starts */}
        <Section>
          <Eyebrow>How it starts</Eyebrow>
          <Heading>With the audit, same as everything else.</Heading>
          <Lede>
            One working session on the business, then written findings within{" "}
            {AUDIT_TURNAROUND}. The findings say whether the marketing or the
            back office is the thing costing you more right now, and the work is
            quoted off them. {QUOTED_AFTER_AUDIT} — no packages, no retainer
            tiers, no setup fee.
          </Lede>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={AUDIT_CTA.href} variant="primary">
              {AUDIT_CTA.label}
            </Button>
            <Button href={TALK_FIRST_CTA.href} variant="quiet">
              {TALK_FIRST_CTA.label} &rarr;
            </Button>
          </div>
        </Section>

        <Faq
          items={faqItems}
          eyebrow="Marketing questions"
          heading="What owners ask about this half."
        />

        <CtaBand
          sub={`Start with the ${AUDIT_OFFER} and the findings will say which half to fix first, or book a call and describe the shop to us.`}
        />
      </Shell>
    </>
  );
}
