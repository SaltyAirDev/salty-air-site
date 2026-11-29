import { Button } from "@/components/ui/Button";
import { AUDIT_CTA, AUDIT_OFFER, SLOGAN, TALK_FIRST_CTA } from "@/lib/site";

/**
 * The closing band, and the only teal surface a page is allowed. No grain, no
 * vignette, no second band above it.
 *
 * `heading` defaults to the slogan — one of the two places it belongs, the
 * other being the footer. The homepage passes `TAGLINE` instead, which is the
 * one place the tagline renders on the whole site.
 */
export function CtaBand({
  heading,
  sub = `Start with the ${AUDIT_OFFER}, or book a call and we'll talk through what is actually in your stack.`,
  primaryCta = AUDIT_CTA,
  secondaryCta = TALK_FIRST_CTA,
}: {
  heading?: string;
  sub?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="bg-primary text-white">
      <div className="max-w-3xl mx-auto px-6 md:px-8 py-20 md:py-24 text-center">
        <h2 className="font-heading font-bold tracking-tight text-[1.75rem] md:text-4xl leading-[1.15]">
          {heading ?? <SloganHeading />}
        </h2>
        <p className="mt-5 font-sans text-[17px] leading-relaxed text-white/80 max-w-xl mx-auto">
          {sub}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Button href={primaryCta.href} variant="primary" onTeal>
            {primaryCta.label}
          </Button>
          <Button href={secondaryCta.href} variant="quiet" onTeal>
            {secondaryCta.label} &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
}

/** The slogan with its last word in peach, as the brand sets it. */
function SloganHeading() {
  const words = SLOGAN.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <span className="text-accent">{last}</span>
    </>
  );
}
