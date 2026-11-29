import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

/**
 * One airy band on the light ground, separated from its neighbours by a sand
 * tint or a hairline rather than a colour slab.
 *
 * The content column is narrow on purpose: `max-w-2xl` for prose,
 * `max-w-3xl` where cards need the extra inches. `innerClassName` overrides it
 * per section.
 */
export function Section({
  children,
  className,
  innerClassName,
  tone = "light",
  id,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** `rule` draws a hairline above the section instead of tinting it. */
  tone?: "light" | "sand" | "rule";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28",
        tone === "sand" && "bg-sand/40",
        tone === "rule" && "border-t border-primary/10",
        className,
      )}
    >
      <div className={cn("max-w-3xl mx-auto px-6 md:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

/** Section eyebrow — the small-caps label. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("label-caps block font-sans text-primary/70", className)}>
      {children}
    </span>
  );
}

/** Section heading. Montserrat, tight, ink on the light ground. */
export function Heading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag
      className={cn(
        "font-heading font-bold tracking-tight text-ink text-[1.75rem] leading-[1.15] md:text-[2.25rem] md:leading-[1.12] mt-4",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Body prose at the section's reading size. */
export function Lede({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("mt-6 font-sans text-[17px] md:text-lg leading-relaxed text-body", className)}>
      {children}
    </p>
  );
}
