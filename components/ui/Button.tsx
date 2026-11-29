import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

/**
 * Three meanings, and only three:
 *
 * - `primary` — the one action on the screen. Teal fill, white type (7.1:1).
 * - `outline` — the alternative. Teal hairline, teal type. On a teal surface,
 *   pass `onTeal` and it flips to a white hairline and white type.
 * - `quiet`   — a text link wearing no button at all, for "Talk first →".
 *
 * The shape is a soft rectangle rather than the old pill: the page is a single
 * light column now, and a pill reads as decoration on it.
 */
type Variant = "primary" | "outline" | "quiet";

const shape =
  "inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-sans font-semibold text-[15px] tracking-tight transition-colors duration-200";

const variants: Record<Variant, { light: string; teal: string }> = {
  primary: {
    light: `${shape} bg-primary text-white hover:bg-teal-deep`,
    teal: `${shape} bg-accent text-teal-deep hover:bg-orange`,
  },
  outline: {
    light: `${shape} border border-primary/30 text-primary hover:bg-primary/5`,
    teal: `${shape} border border-white/40 text-white hover:bg-white/10`,
  },
  quiet: {
    light:
      "inline-flex items-center font-sans font-semibold text-[15px] text-primary underline decoration-primary/30 decoration-1 underline-offset-4 transition-colors hover:decoration-primary",
    teal: "inline-flex items-center font-sans font-semibold text-[15px] text-accent underline decoration-accent/40 decoration-1 underline-offset-4 transition-colors hover:decoration-accent",
  },
};

export function Button({
  href,
  variant = "primary",
  onTeal = false,
  children,
  className,
}: {
  href: string;
  variant?: Variant;
  /** Set on the one teal surface a page is allowed, so the type stays legible. */
  onTeal?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const classes = cn(variants[variant][onTeal ? "teal" : "light"], className);

  // Stripe checkout, the Google calendar, and mailto: all have to leave the
  // app, so they stay plain anchors; internal routes get client navigation.
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
