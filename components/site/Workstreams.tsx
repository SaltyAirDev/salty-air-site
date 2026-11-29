import Link from "next/link";
import { workstreams } from "@/lib/offers";
import { MARKETING_WORKSTREAM_ENABLED } from "@/lib/site";

/**
 * The two workstreams behind the audit: AI back office, and Marketing & SEO.
 *
 * Reads `MARKETING_WORKSTREAM_ENABLED` and drops the marketing card when it is
 * off, so there is never a link to a page that 404s. The caller is responsible
 * for the line underneath — the homepage says "The audit decides which comes
 * first", and swaps in "Marketing help? Ask on the call." when the flag is off.
 *
 * Never a package price. Neither card carries a figure of any kind.
 */
export function Workstreams() {
  const visible = workstreams.filter(
    (stream) => !stream.flagged || MARKETING_WORKSTREAM_ENABLED,
  );

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {visible.map((stream) => (
        <div
          key={stream.title}
          className="flex flex-col rounded-2xl border border-primary/15 bg-white p-7"
        >
          <h3 className="font-heading font-bold text-xl text-ink">{stream.title}</h3>
          <p className="mt-2 font-sans text-[15px] font-medium leading-snug text-primary">
            {stream.tagline}
          </p>
          <p className="mt-4 font-sans text-[15px] leading-relaxed text-body">
            {stream.desc}
          </p>
          <ul className="mt-5 flex flex-col gap-2.5 font-sans text-[15px] leading-relaxed text-body">
            {stream.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 shrink-0 h-1.5 w-1.5 rounded-full bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-7">
            <Link
              href={stream.href}
              className="font-sans font-semibold text-[15px] text-primary underline decoration-primary/30 decoration-1 underline-offset-4 transition-colors hover:decoration-primary"
            >
              {stream.linkLabel} &rarr;
            </Link>
          </p>
        </div>
      ))}
    </div>
  );
}
