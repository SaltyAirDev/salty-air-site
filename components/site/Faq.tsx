import { Eyebrow, Heading, Section } from "@/components/site/Section";
import type { FaqItem } from "@/components/seo/FaqJsonLd";

/**
 * The FAQ block. Plain `<details>` so it works without JavaScript, and the
 * same items the page hands to `FaqJsonLd`, so the structured data and the
 * rendered copy can never disagree.
 */
export function Faq({
  items,
  eyebrow = "Common questions",
  heading = "What owners ask first.",
}: {
  items: FaqItem[];
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <Section tone="sand">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading>{heading}</Heading>

      <div className="mt-10 divide-y divide-primary/15 border-y border-primary/15">
        {items.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex items-start justify-between gap-6 cursor-pointer list-none font-heading font-semibold text-[17px] text-ink marker:hidden">
              {item.q}
              <span
                aria-hidden
                className="mt-1.5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2v12M2 8h12"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </summary>
            <p className="mt-3 pr-10 font-sans text-[15px] leading-relaxed text-body">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
