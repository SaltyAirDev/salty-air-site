import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Cta = { label: string; href: string };

/**
 * The top of every page: type on the light ground, and nothing else.
 *
 * The old full-bleed teal grain hero and its split photograph are gone — the
 * deck chrome made every page open on the same slab, which read as decoration
 * rather than as an argument. So: eyebrow, H1 with its last phrase in the
 * accent, one plain line under it, and at most one button plus one quiet link.
 *
 * `secondaryCta` renders as a quiet text link, not a second button, so the
 * primary action never has to compete.
 */
export function PageHero({
  eyebrow,
  headline,
  headlineAccent,
  sub,
  primaryCta,
  secondaryCta,
  footnote,
  align = "left",
  children,
}: {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  sub: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  footnote?: string;
  /** Centred for the homepage; left-aligned everywhere else. */
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const centered = align === "center";

  return (
    <section className="bg-background">
      <div
        className={cn(
          "max-w-3xl mx-auto px-6 md:px-8 pt-32 pb-16 md:pt-40 md:pb-20",
          centered && "text-center",
        )}
      >
        <span className="label-caps block font-sans text-primary/70">{eyebrow}</span>

        <h1
          className={cn(
            // text-balance so a long headline does not leave an orphan
            // word on its own line — the accent phrase carries a peach rule,
            // and a rule under one stray word reads as a mistake.
            "mt-5 font-heading font-bold tracking-tight text-balance text-ink text-[2.1rem] leading-[1.1] md:text-[3.25rem] md:leading-[1.06]",
            centered && "mx-auto",
          )}
        >
          {headline}
          {headlineAccent ? (
            <>
              {" "}
              {/* Peach is the accent, but peach *type* on off-white is about
                  1.4:1 — unreadable. So the phrase stays teal and the peach
                  does its work as the rule under it. */}
              <span className="text-primary underline decoration-accent decoration-[0.14em] underline-offset-[0.16em]">
                {headlineAccent}
              </span>
            </>
          ) : null}
        </h1>

        <p
          className={cn(
            "mt-6 font-sans text-[17px] md:text-lg leading-relaxed text-body max-w-xl",
            centered && "mx-auto",
          )}
        >
          {sub}
        </p>

        {(primaryCta || secondaryCta) && (
          <div
            className={cn(
              "mt-9 flex flex-wrap items-center gap-x-7 gap-y-4",
              centered && "justify-center",
            )}
          >
            {primaryCta && (
              <Button href={primaryCta.href} variant="primary">
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button href={secondaryCta.href} variant="quiet">
                {secondaryCta.label} →
              </Button>
            )}
          </div>
        )}

        {footnote && (
          <p className="mt-8 font-sans text-sm leading-relaxed text-body/70 max-w-xl">
            {footnote}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
