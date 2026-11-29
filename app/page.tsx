import Link from "next/link";
import { Shell } from "@/components/site/Shell";
import { Section, Eyebrow, Heading, Lede } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { FaqJsonLd, type FaqItem } from "@/components/seo/FaqJsonLd";
import { PlaceholderCard } from "@/components/site/PlaceholderCard";
import { Workstreams } from "@/components/site/Workstreams";
import { Button } from "@/components/ui/Button";
import {
  auditDeliverables,
  frameworkSteps,
  leaks,
  shsProof,
} from "@/lib/offers";
import { GC_PATH, trades, tradeHref } from "@/lib/trades";
import {
  AUDIT_CREDIT_DAYS,
  AUDIT_OFFER,
  AUDIT_PATH,
  AUDIT_PRICE,
  AUDIT_SESSION,
  AUDIT_TURNAROUND,
  HERO_CTA,
  HERO_EYEBROW,
  HERO_HEADLINE,
  HERO_HEADLINE_ACCENT,
  HERO_SUB,
  MARKETING_WORKSTREAM_ENABLED,
  SHS_NAME,
  TAGLINE,
  TALK_FIRST_CTA,
} from "@/lib/site";

/**
 * The homepage, direction B (leak-first).
 *
 * The front door is a concrete leak — missed calls, slow follow-up, a shop
 * nobody finds — and the two workstreams are two patches on the same pipe. It
 * reads like a punchy post at the top, then gets plain and specific about the
 * offer. Every "fix" line names a mechanism (text-back, follow-up, intake),
 * never a result we have not measured.
 *
 * Hero copy lives in lib/site.ts so the direction can be swapped in one file.
 * Page metadata for `/` lives in app/layout.tsx, since it is the site-wide
 * default.
 */

/** How many of the six leaks survive the marketing flag. */
const leakCount = leaks.filter(
  (leak) => !leak.marketing || MARKETING_WORKSTREAM_ENABLED,
).length;
const leakCountWord = leakCount === 6 ? "Six" : "Four";

const faqItems: FaqItem[] = [
  {
    q: "How do I know where my leak is?",
    a: `That is what the audit is for. One working session of ${AUDIT_SESSION} on every system in the business, then written findings within ${AUDIT_TURNAROUND}: what you pay for, where your team retypes the same thing, and which fixes are worth making first. Guessing at it from the outside would be a worse use of your ${AUDIT_PRICE}.`,
  },
  {
    q: `What does the ${AUDIT_PRICE} cover?`,
    a: `Five things, all in writing: a systems inventory, a map of how a job moves with every re-key marked, a ranked list of the top three to five fixes, the working session itself, and the findings document within ${AUDIT_TURNAROUND}. You keep the document whether or not we work together after.`,
  },
  {
    q: "What happens after the audit?",
    a: MARKETING_WORKSTREAM_ENABLED
      ? "The findings say which of the two workstreams comes first — the AI back office, or the marketing and SEO. We quote that work off the findings, and if you sign within fourteen days of them landing, the audit fee comes off it."
      : `The findings say what to fix first. We quote that work off them, and if you sign within ${AUDIT_CREDIT_DAYS} days of the findings landing, the audit fee comes off it. If the answer is to change two settings and cancel a subscription, you will have that in writing and you can go do it.`,
  },
  {
    q: "What does the work after the audit cost?",
    a: "Quoted after the audit. We do not publish a range, a tier, or a monthly band, because a number given before we have seen your stack would be a guess. The audit is the only price on this site and it stays that way on purpose.",
  },
  {
    q: "Do we need to buy new software?",
    a: "Usually no. Most businesses we meet already own what they need and use a fraction of it, because none of it talks to the rest. If something genuinely has to be set up, we set it up in an account in your name — and if the fix is to turn on something you already pay for, that is what the findings will say.",
  },
  {
    q: "Who owns the accounts and the work?",
    a: "You do. Everything is built in accounts in your name, documented as we go, with the source yours. The domain and the profiles stay yours too. If we part ways, the stack keeps running and you keep the keys.",
  },
  {
    q: "Is this only for trades?",
    a: "Trades are where we started, and most of this site is written in their language. But restaurants and other local service businesses have exactly the same leaks — missed calls, slow follow-up, reviews nobody asks for. If the phone and the follow-up run your business, the work is the same.",
  },
  {
    q: "Why are there no numbers on this site?",
    a: `No percentages, no hours saved, no close rates. We have not measured them, and publishing numbers we have not measured would make everything else here worth less. The one engagement we can point at is ${SHS_NAME}, and it is listed as what was built — not as what it returned.`,
  },
];

export default function Home() {
  return (
    <>
      <FaqJsonLd items={faqItems} />
      <Shell>
        <PageHero
          eyebrow={HERO_EYEBROW}
          headline={HERO_HEADLINE}
          headlineAccent={HERO_HEADLINE_ACCENT}
          sub={HERO_SUB}
          primaryCta={HERO_CTA}
          secondaryCta={TALK_FIRST_CTA}
        />

        {/* 2. The leak, expanded. Problem, then the mechanism that plugs it. */}
        <Section tone="sand" id="the-leak">
          <Eyebrow>Where it goes</Eyebrow>
          <Heading>{leakCountWord} places the dollar slips out.</Heading>
          <Lede>
            None of these are software problems. They are handoffs nobody owns,
            and every one of them has a mechanism that closes it.
          </Lede>

          <ul className="mt-12 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {leaks
              .filter((leak) => !leak.marketing || MARKETING_WORKSTREAM_ENABLED)
              .map((leak) => (
                <li key={leak.problem} className="py-6">
                  <p className="font-heading font-semibold text-[17px] leading-snug text-ink">
                    {leak.problem}
                  </p>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                    <span className="font-semibold text-primary">What fixes it: </span>
                    {leak.fix}
                  </p>
                </li>
              ))}
          </ul>
        </Section>

        {/* 3. Two parts, one shop. */}
        <Section id="workstreams">
          <Eyebrow>What we do about it</Eyebrow>
          <Heading>Two patches, one pipe.</Heading>
          <Lede>
            The back office and the marketing are the same leak from two ends.
            One answers the work that already found you; the other makes sure
            more of it does.
          </Lede>

          <div className="mt-12">
            <Workstreams />
          </div>

          <p className="mt-7 font-sans text-[15px] leading-relaxed text-body">
            {MARKETING_WORKSTREAM_ENABLED
              ? "The audit decides which comes first."
              : "Marketing help? Ask on the call."}
          </p>
        </Section>

        {/* 4. Proof. One real engagement, then two honest blanks. */}
        <Section tone="sand" id="proof">
          <Eyebrow>Proof</Eyebrow>
          <Heading>We plugged these leaks in our own shop first.</Heading>
          <Lede>
            {SHS_NAME} is our own home services company. Every leak above has a
            patch in it that we built and still run — listed here as what was
            built, with no performance figures attached, because none have been
            measured.
          </Lede>

          <dl className="mt-12 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {shsProof.map((item) => (
              <div key={item.leak} className="py-5">
                <dt className="font-sans text-[15px] font-semibold text-ink">
                  {item.leak}
                </dt>
                <dd className="mt-1.5 font-sans text-[15px] leading-relaxed text-body">
                  {item.built}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8">
            <Button href="/case-studies/salty-home-services" variant="quiet">
              Read the case study &rarr;
            </Button>
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <PlaceholderCard>
              Second client story, coming when it&rsquo;s real.
            </PlaceholderCard>
            <PlaceholderCard>
              Third client story, coming when it&rsquo;s real.
            </PlaceholderCard>
          </div>
        </Section>

        {/* 5. The named method. */}
        <Section id="how-it-runs">
          <Eyebrow>How it runs</Eyebrow>
          <Heading>Audit, connect, automate.</Heading>
          <Lede>
            In that order, because connecting what you already own is the
            cheapest fix available and almost nobody has had it done properly.
          </Lede>

          <ol className="mt-12 flex flex-col">
            {frameworkSteps.map((step, i) => (
              <li
                key={step.title}
                className="border-t border-primary/15 py-7 first:pt-0 first:border-t-0"
              >
                <span className="label-caps font-sans text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading font-bold text-xl text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-relaxed text-body">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        {/* 6. The one price on the site. */}
        <Section tone="sand" id="the-audit">
          <Eyebrow>Start here</Eyebrow>
          <Heading>The {AUDIT_OFFER}.</Heading>
          <Lede>
            One working session of {AUDIT_SESSION} on every system in the
            business. Written findings within {AUDIT_TURNAROUND}. Five
            deliverables, all of them on paper.
          </Lede>

          <ol className="mt-10 flex flex-col divide-y divide-primary/15 border-y border-primary/15">
            {auditDeliverables.map((item, i) => (
              <li key={item.title} className="flex items-baseline gap-4 py-4">
                <span className="label-caps shrink-0 font-sans text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-sans text-[15px] leading-snug text-ink">
                  {item.title}
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-7 font-sans text-[15px] leading-relaxed text-body">
            Sign for the work within {AUDIT_CREDIT_DAYS} days of the findings
            landing and the {AUDIT_PRICE} comes off it. Don&rsquo;t, and the
            findings are yours either way.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={AUDIT_PATH} variant="primary">
              What&rsquo;s in the audit
            </Button>
            <Button href={TALK_FIRST_CTA.href} variant="quiet">
              {TALK_FIRST_CTA.label} &rarr;
            </Button>
          </div>
        </Section>

        {/* 7. Who it's for, and who it isn't. */}
        <Section id="fit">
          <Eyebrow>Fit</Eyebrow>
          <Heading>Who this is for.</Heading>
          <Lede>
            Trade shops, home services, and general contractors — big enough
            that the software has become somebody&rsquo;s second job, not big
            enough to have hired for it.
          </Lede>
          <p className="mt-5 font-sans text-[17px] leading-relaxed text-body">
            Also works for restaurants and other local service businesses: if
            the phone and the follow-up run the business, the same leaks apply.
          </p>

          <p className="mt-7 font-sans text-[15px] leading-relaxed text-body">
            Written up by trade:{" "}
            {trades.map((trade, i) => (
              <span key={trade.slug}>
                {i > 0 && ", "}
                <Link
                  href={tradeHref(trade.slug)}
                  className="text-primary underline decoration-primary/30 decoration-1 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  {trade.label.toLowerCase()}
                </Link>
              </span>
            ))}
            , and{" "}
            <Link
              href={GC_PATH}
              className="text-primary underline decoration-primary/30 decoration-1 underline-offset-4 transition-colors hover:decoration-primary"
            >
              general contractors
            </Link>
            .
          </p>

          <div className="mt-12 rounded-2xl border border-primary/15 bg-white p-7">
            <h3 className="font-heading font-bold text-lg text-ink">
              And who it isn&rsquo;t for
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 font-sans text-[15px] leading-relaxed text-body">
              <li>
                Not a software rip-and-replace. We build around what you already
                dispatch or book from.
              </li>
              <li>
                Not a course. Nobody is going to teach you to do this in your
                evenings.
              </li>
              <li>
                Not med spas, agencies, or anyone selling this work on. We stay
                where the phone books real work.
              </li>
            </ul>
          </div>
        </Section>

        <Faq
          items={faqItems}
          eyebrow="Common questions"
          heading="What owners ask first."
        />

        {/* 9. The tagline's one appearance on the whole site. */}
        <CtaBand
          heading={TAGLINE}
          sub="Plug the leak, keep the dollar, go home on time."
          primaryCta={HERO_CTA}
          secondaryCta={TALK_FIRST_CTA}
        />
      </Shell>
    </>
  );
}
