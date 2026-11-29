import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerColumns, legalLinks } from "@/lib/nav";
import { EMAIL, SLOGAN } from "@/lib/site";

/**
 * Light footer on a sand tint. It used to be a second teal grain band, which
 * meant every page ended on two dark slabs in a row — now the closing CTA
 * band is the one teal surface and this sits quietly under it.
 *
 * The slogan lives here and in that band, and nowhere else.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const words = SLOGAN.split(" ");
  const lastWord = words.pop();

  return (
    <footer className="bg-sand/40 border-t border-primary/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          <div>
            <Logo variant="teal" large className="h-9 mb-5" />
            <p className="font-heading font-semibold text-[17px] leading-snug text-ink">
              {words.join(" ")} <span className="text-burnt">{lastWord}</span>
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-body">
              An AI back office and the marketing that feeds it, for trades,
              home services, GCs and local service businesses.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block font-sans text-sm text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
            >
              {EMAIL}
            </a>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="label-caps font-sans text-body/60">{col.title}</h2>
              <ul className="mt-5 flex flex-col gap-3 font-sans text-sm text-body">
                {col.links.map((link) => {
                  const external = link.href.startsWith("http");
                  const mailto = link.href.startsWith("mailto:");
                  return (
                    <li key={link.href}>
                      {external || mailto ? (
                        <a
                          href={link.href}
                          {...(external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="transition-colors hover:text-primary"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="transition-colors hover:text-primary">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-4 label-caps font-sans text-body/60">
          <p>
            Salty Air Co. <span className="mx-2 text-primary/25">|</span> © {year}
          </p>
          {/* Real anchors — these two were plain text in the old footer, which
              is why /privacy and /terms read as 404s to anyone who tried. */}
          <p className="flex items-center gap-2">
            {legalLinks.map((link, i) => (
              <span key={link.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-primary/25">|</span>}
                <Link href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
