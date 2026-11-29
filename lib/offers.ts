/**
 * The offer: one published price, two workstreams behind it.
 *
 * 1. The $499 Integration Audit — the entry point, and the only price.
 * 2. AI back office — quoted after the audit.
 * 3. Marketing & SEO — quoted after the audit, and only public when
 *    MARKETING_WORKSTREAM_ENABLED is on.
 * 4. Keep it running — quoted after the audit, monthly.
 *
 * The audit is the ONLY price on this site. Nothing else carries a figure
 * anywhere: no ranges, no "starting at", no monthly bands, no package prices,
 * and none in the JSON-LD either. A scope comes out of the audit and the
 * number comes out of the scope.
 */
import {
  AUDIT_CTA,
  AUDIT_NAME,
  AUDIT_PRICE,
  AUDIT_SESSION,
  AUDIT_TURNAROUND,
  BACK_OFFICE_PATH,
  CALL_CTA,
  MARKETING_PATH,
  MARKETING_WORKSTREAM_ENABLED,
  QUOTED_AFTER_AUDIT,
  SHS_NAME,
} from "./site";

export type Offer = {
  name: string;
  /** Rendered verbatim where the price sits. */
  price: string;
  period: string;
  /** Small label above the name — which rung of the ladder this is. */
  badge: string;
  desc: string;
  features: string[];
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  note: string | null;
};

export const auditOffer: Offer = {
  name: AUDIT_NAME,
  price: AUDIT_PRICE,
  period: "One-time",
  badge: "Start here",
  desc: "We map the systems you are already paying for, find every place your team retypes something, and hand you a ranked list of what to fix first.",
  features: [
    "An inventory of what you pay for, and — separately — what your team actually uses",
    "A map of how a job moves, marking every point where somebody retypes it",
    "The top three to five fixes worth making, ranked, with what each involves",
    `A working session of ${AUDIT_SESSION}, then written findings within ${AUDIT_TURNAROUND}`,
  ],
  cta: AUDIT_CTA,
  secondaryCta: CALL_CTA,
  note: "You keep the findings whether or not we work together after.",
};

/**
 * What the $499 buys. Five deliverables, nothing implied beyond them.
 *
 * Lives here rather than on /audit because the homepage lists the same five —
 * one source so the glance version and the long version cannot drift.
 */
export const auditDeliverables: Array<{ title: string; desc: string }> = [
  {
    title: "Systems inventory",
    desc: "A written list of every piece of software the business pays for, and — separately — what your team actually uses. The two lists are rarely the same, and the gap is usually the first thing worth acting on.",
  },
  {
    title: "Integration and double-entry map",
    desc: "A diagram and a written walkthrough of how information moves through your business, marking every point where somebody retypes data that already exists somewhere else. Estimating, CRM, scheduling, accounting, phones.",
  },
  {
    title: "Priority connection list",
    desc: "The top three to five fixes, ranked. For each one: what connects to what, and whether it is a connector you already pay for, a setup nobody turned on, or something that has to be built.",
  },
  {
    title: "Written findings and a working session",
    desc: `A working session of ${AUDIT_SESSION} with you and whoever actually runs the office — screen share through the systems, following one real job end to end — then the findings as a written document.`,
  },
  {
    title: `Delivered in ${AUDIT_TURNAROUND}`,
    desc: `The document lands within ${AUDIT_TURNAROUND} of the working session. If there is work worth doing, it outlines what that work would cover, and we go through the number with you directly.`,
  },
];

/** Workstream one. Scoped off the audit's findings, so it has no price. */
export const backOfficeOffer: Offer = {
  name: "AI back office",
  price: QUOTED_AFTER_AUDIT,
  period: "Per scope of work",
  badge: "Workstream one",
  desc: "The phones answered, the follow-up sent, and the systems you already pay for talking to each other instead of to a person with a clipboard.",
  features: [
    "Missed-call text-back and an answering line that takes the details",
    "Intake landing in the field software or booking system without a re-key",
    "Estimate or quote follow-up and review requests running on a schedule",
    "Scheduling, CRM, and the books reading from the same record",
  ],
  cta: { label: "See the back office", href: BACK_OFFICE_PATH },
  secondaryCta: CALL_CTA,
  note: "Quoted off the audit's findings, so the number describes real work rather than a package.",
};

/** Workstream two. Only rendered where the flag allows it. */
export const marketingOffer: Offer = {
  name: "Marketing & SEO, done for you",
  price: QUOTED_AFTER_AUDIT,
  period: "Per scope of work",
  badge: "Workstream two",
  desc: "A site that gets found, the local search basics kept tidy, and reviews asked for — all of it feeding the back office instead of a separate inbox.",
  features: [
    "A site built to be found for the work you want, and to book it",
    "Local search basics: profile, hours, service and menu details, categories",
    "Review requests wired into the back office, not a separate tool",
    "Simple ongoing content, so the site does not go stale",
  ],
  cta: { label: "See the marketing work", href: MARKETING_PATH },
  secondaryCta: CALL_CTA,
  note: "No rankings promised and no traffic numbers published. The accounts and the domain stay yours.",
};

/** What keeps the two workstreams alive once they are live. Monthly. */
export const supportOffer: Offer = {
  name: "Keep it running",
  price: QUOTED_AFTER_AUDIT,
  period: "Monthly",
  badge: "Then we keep it alive",
  desc: "Someone on the hook once it is live. Seasons turn, crews change, vendors push updates, and a system nobody owns quietly stops working.",
  features: [
    "Monitoring and fixes on everything we built or connected",
    "Changes as the business changes — new trade, new crew, new software",
    "The vendor and subscription calls, off your plate",
    "A standing working session and a monthly note on what shipped",
  ],
  cta: { label: "How it stays alive", href: `${BACK_OFFICE_PATH}#keep-it-running` },
  secondaryCta: CALL_CTA,
  note: "No figure listed on purpose. Start with the audit and the scope writes itself.",
};

/**
 * The published ladder, in order, with the marketing rung dropped when the
 * flag is off. /pricing renders this as one stacked list.
 */
export const offers: Offer[] = [
  auditOffer,
  backOfficeOffer,
  ...(MARKETING_WORKSTREAM_ENABLED ? [marketingOffer] : []),
  supportOffer,
];

/**
 * Six places the dollar slips out, each with the mechanism that plugs it.
 *
 * Owner language, no numbers — nothing here has been measured, so nothing here
 * is quantified. The `marketing` flag marks the two items that only make sense
 * while the marketing workstream is public; the homepage filters on it.
 */
export const leaks: Array<{ problem: string; fix: string; marketing?: true }> = [
  {
    problem: "The phone rings while you are under a sink.",
    fix: "Missed-call text-back in seconds, and an answering line that takes the details when nobody is free.",
  },
  {
    problem: "Web leads arrive as an email somebody retypes into dispatch.",
    fix: "Intake connected straight to the field software or booking system, job details attached.",
  },
  {
    problem: "Estimates go out and then sit there.",
    fix: "Follow-up on a schedule until the quote is won, lost, or answered — not until somebody remembers it.",
  },
  {
    problem: "Nobody ever asks the happy customer for a review.",
    fix: "A review request that goes out when the job or the order closes, while they still mean it.",
  },
  {
    problem: "You have a site, and nobody finds it.",
    fix: "A site built to be found for the work you want, plus the local search basics kept tidy.",
    marketing: true,
  },
  {
    problem: "The marketing does not talk to the office.",
    fix: "Leads from the site, the profile, and the ads all land in the same system the office already works from.",
    marketing: true,
  },
];

/**
 * The two workstreams as the homepage, /pricing, and /audit present them.
 * Rendered by components/site/Workstreams.tsx, which reads the flag.
 */
export const workstreams: Array<{
  title: string;
  tagline: string;
  desc: string;
  items: string[];
  href: string;
  linkLabel: string;
  /** Hidden entirely while MARKETING_WORKSTREAM_ENABLED is off. */
  flagged?: true;
}> = [
  {
    title: "AI back office",
    tagline: "So the phone and the follow-up stop depending on somebody remembering.",
    desc: "The systems you already pay for, connected — plus whatever is missing, set up and wired in.",
    items: [
      "Missed-call text-back and an answering line",
      "Intake into the field software or booking system, no retyping",
      "Estimate follow-up, review requests, and scheduling",
      "The books and the CRM reading the same record",
    ],
    href: BACK_OFFICE_PATH,
    linkLabel: "How we connect a stack",
  },
  {
    title: "Marketing & SEO, done for you",
    tagline: "So the work coming in lands where the office already looks.",
    desc: "A site that gets found and the local search basics, feeding the back office rather than a separate inbox.",
    items: [
      "A site built to be found for the work you want",
      "Local search basics, kept current",
      "Review requests wired into the back office",
      "Simple ongoing content",
    ],
    href: MARKETING_PATH,
    linkLabel: "What the marketing covers",
    flagged: true,
  },
];

/**
 * Audit → Connect → Automate. The named method, in our own words: three steps
 * in the order we actually run them, one sentence each.
 *
 * It is the sequence, not a brand: connecting what a business already owns is
 * the cheapest fix available, so it comes before anything new gets built, and
 * automation is what a connected stack makes possible rather than a product we
 * sell on its own.
 */
export const frameworkSteps: Array<{ title: string; desc: string }> = [
  {
    title: "Audit",
    desc: `One working session on every system in the business, then written findings within ${AUDIT_TURNAROUND}: what you pay for, where your team retypes the same information, and which fixes are worth making first. That is the ${AUDIT_PRICE} ${AUDIT_NAME}.`,
  },
  {
    title: "Connect",
    desc: MARKETING_WORKSTREAM_ENABLED
      ? "The systems you already run, wired together in accounts you own, and whatever was bought and never turned on, set up. On the marketing side, the site and the search basics get published and pointed back into the same stack."
      : "The systems you already run, wired together in accounts you own. Whatever was bought and never turned on, set up. Where no integration exists for how your shop works, we write one.",
  },
  {
    title: "Automate",
    desc: "Then it keeps running: the follow-ups, the reminders, the review requests, and the reporting stop depending on somebody remembering to do them — and somebody stays on the hook when seasons turn and crews change.",
  },
];

/**
 * The three things we say about ourselves, in one line each. Kept as copy
 * (the ValuePillars component is gone) and carried on /about.
 */
export const valuePillars: Array<{ title: string; desc: string }> = [
  {
    title: "Connect what you already bought.",
    desc: "You are not short on software. You are short on software that talks. We start from the stack you already pay for and make it work as one system — not by replacing it, and not by selling you another login.",
  },
  {
    title: "Get in the business, don't advise it.",
    desc: "We get into the operation: the ride-alongs, the actual intake process, how the office really books a job, where the spreadsheet lives. Then we build. You get engineers in your operation, not a deck of recommendations you have to go implement.",
  },
  {
    title: "Build the missing piece.",
    desc: "Sometimes there is no integration to buy, because nobody built one for how your shop actually works. That is the part we write ourselves. Connecting off-the-shelf tools is where we start; custom is where we finish the job.",
  },
];

/**
 * The back office a shop usually ends up with once its stack is connected.
 * Still the trade-page language, and still what runs at Salty Home Services.
 */
export const backOfficeSystems: Array<{ title: string; desc: string }> = [
  {
    title: "Missed-call text-back & AI answering",
    desc: "Every call you can't pick up gets a text back in seconds, and the answering line takes the details when nobody is free. Built on Quo.",
  },
  {
    title: "Lead routing into Housecall Pro or Jobber",
    desc: "Web and phone leads land straight in the system you already dispatch from, with the job details attached. No retyping.",
  },
  {
    title: "Estimate follow-up",
    desc: "Sent estimates get chased on a schedule instead of sitting in a folder until the customer books someone else.",
  },
  {
    title: "Review requests",
    desc: "Closed jobs trigger a review ask, timed for when the customer is still happy about the work.",
  },
  {
    title: "CRM & scheduling",
    desc: "Your customer records, job history, and calendar kept in one place and actually maintained.",
  },
  {
    title: "SEO website",
    desc: "A site built to get found for the work you want, and to book it — not a brochure.",
  },
];

/**
 * The three commitments carried over from the old /embedded page, condensed
 * into the "keep it running" section on the back office page.
 */
export const supportCommitments: Array<{ title: string; desc: string }> = [
  {
    title: "We show up in the business",
    desc: "On the phones, in the dispatch board, in the estimate folder, at the host stand. Before anything gets built, and after. You should not have to explain your business twice, or write a spec to get work done.",
  },
  {
    title: "We own the stack",
    desc: "The software, the integrations, the accounts, the subscriptions, and the vendor calls. One team responsible for all of it instead of four vendors pointing at each other while you referee.",
  },
  {
    title: "We keep shipping",
    desc: "Small pieces that go live and get used. Not a six-month project with a launch date and an invoice schedule. If something is not working by Thursday, it changes.",
  },
];

/** The first ninety days, condensed from the old /embedded page. */
export const firstNinetyDays: Array<{ label: string; heading: string; desc: string }> = [
  {
    label: "First 30 days",
    heading: "We learn the business",
    desc: "Time with you and whoever answers the phone, an inventory of every system you pay for, and a written picture of where work falls between them — then agreement on the first two or three things we touch.",
  },
  {
    label: "Days 30–60",
    heading: "We connect and set up",
    desc: "The phone usually goes first: text-back and answering wired into dispatch. Then intake into the system you already work off, and follow-up running on a schedule rather than on memory. All of it in your accounts, documented.",
  },
  {
    label: "Days 60–90",
    heading: "We run it and widen",
    desc: "A standing working session on what shipped and what is next, the books and reporting brought onto the same record, custom builds where the integration ran out of road, and the subscription cleanup nobody gets to.",
  },
];

/** The SHS stack, mapped to the leaks it plugs. Facts only, no metrics. */
export const shsProof: Array<{ leak: string; built: string }> = [
  {
    leak: "Calls missed while the crew was on a job",
    built: `Missed-call text-back and an AI answering line on Quo, so ${SHS_NAME} replies before the homeowner dials the next shop.`,
  },
  {
    leak: "Web leads retyped into dispatch",
    built: "The lead form posts straight into Housecall Pro with the job details attached.",
  },
  {
    leak: "Estimates nobody chased",
    built: "Sent estimates get followed up on a schedule instead of waiting on somebody's memory.",
  },
  {
    leak: "Reviews never asked for",
    built: "Completed jobs trigger a review request to the customer.",
  },
  {
    leak: "A schedule spread across text threads",
    built: "Jobs, crews, and customer records live in one calendar.",
  },
  {
    leak: "A site nobody finds",
    built: "saltyhomeservices.co — the SEO site we built and still run, wired into the same intake.",
  },
];
