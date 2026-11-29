import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import {
  AUDIT_NAME,
  AUDIT_PATH,
  AUDIT_PRICE,
  EMAIL,
  GA_MEASUREMENT_ID,
  IS_PRODUCTION,
  LINKEDIN_URL,
  MARKETING_WORKSTREAM_ENABLED,
  POSITIONING,
  SERVICE_TYPE,
  SITE_URL,
  SLOGAN,
} from "@/lib/site";
import { backOfficeOffer, marketingOffer, supportOffer } from "@/lib/offers";
import { allSystems } from "@/lib/systems";

// Montserrat site-wide, headings and body both. It is a variable font, so no
// explicit weight list is needed — globals.css points --font-heading and
// --font-sans at this one variable.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const TITLE = "AI Back Office & Marketing for Trades & Local Business | Salty Air";
const DESCRIPTION =
  "Missed calls answered, follow-up sent, and the marketing that feeds it — built on the software you already pay for. For trades, home services, GCs and local service businesses. $499 audit.";

export const metadata: Metadata = {
  // `%s` is filled by each page's own title; `/` uses the default.
  title: { default: TITLE, template: "%s | Salty Air" },
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  applicationName: "Salty Air",
  authors: [{ name: "Salty Air", url: SITE_URL }],
  creator: "Salty Air",
  publisher: "Salty Air",
  category: "technology",
  keywords: [
    "ai back office for trades",
    "missed call text back",
    "systems integration for contractors",
    "contractor software integration",
    "marketing for trades",
    "seo for home services",
    "Housecall Pro integration",
    "Jobber integration",
    "ServiceTitan integration",
    "QuickBooks integration for contractors",
    "Procore integration",
    "custom software for trades",
  ],
  // Preview and local builds must never compete with www in the index.
  robots: IS_PRODUCTION
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false, nocache: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Salty Air",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The audit is the only priced offer on the site, so it is the only Offer
  // here carrying a `price`. Both workstreams and the ongoing support are
  // quoted after the audit — see lib/offers.ts — so they appear with a
  // description and no figure of any kind. The marketing workstream only
  // appears while it is public, for the same reason it is absent from the
  // sitemap when the flag is off.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: "Salty Air",
    description: POSITIONING,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-saltyair-teal-lg.png`,
    image: `${SITE_URL}/brand/logo-saltyair-teal-lg.png`,
    email: EMAIL,
    slogan: SLOGAN,
    serviceType: SERVICE_TYPE,
    sameAs: [LINKEDIN_URL],
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Trade and home service businesses — electricians, plumbers, HVAC, handymen, roofers, landscapers — construction general contractors and specialty subcontractors, and local service businesses such as restaurants",
    },
    knowsAbout: [
      "AI back office",
      "Systems integration",
      "Custom software development",
      "Local search and SEO",
      ...allSystems,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Salty Air offers",
      itemListElement: [
        {
          "@type": "Offer",
          priceCurrency: "USD",
          price: AUDIT_PRICE.replace("$", ""),
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}${AUDIT_PATH}`,
          itemOffered: { "@type": "Service", name: AUDIT_NAME },
        },
        {
          "@type": "Offer",
          // No price: quoted after the audit.
          availability: "https://schema.org/InStock",
          itemOffered: {
            "@type": "Service",
            name: backOfficeOffer.name,
            description:
              "The back office scoped from the audit: missed-call text-back and answering, intake into the field service or booking system, estimate follow-up, review requests, scheduling, and custom builds where nothing off the shelf fits.",
          },
        },
        ...(MARKETING_WORKSTREAM_ENABLED
          ? [
              {
                "@type": "Offer",
                // No price: quoted after the audit.
                availability: "https://schema.org/InStock",
                itemOffered: {
                  "@type": "Service",
                  name: marketingOffer.name,
                  description:
                    "Done-for-you marketing and SEO: a site built to be found, local search basics kept current, and review requests wired into the back office. No rankings or traffic figures promised.",
                },
              },
            ]
          : []),
        {
          "@type": "Offer",
          // No price: quoted after the audit.
          availability: "https://schema.org/InStock",
          itemOffered: {
            "@type": "Service",
            name: supportOffer.name,
            description:
              "Ongoing monthly support on everything built or connected: monitoring, fixes, changes as the business changes, and the vendor decisions off the owner's plate.",
          },
        },
      ],
    },
  };

  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-ink font-sans selection:bg-accent selection:text-teal-deep">
        {children}
      </body>
      {/* Production only — keeps local dev and Vercel preview builds out of the
          GA4 reports. Loads after hydration, so it does not block rendering. */}
      {process.env.NODE_ENV === "production" && IS_PRODUCTION && (
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      )}
    </html>
  );
}
