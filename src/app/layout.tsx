import type { Metadata } from "next";
import { Instrument_Serif, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LeadWidget } from "@/components/lead-widget";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Headlines are set very large (up to 104px), so a late swap from the fallback
// serif reflows the whole page (desktop CLS was 0.735). "optional" keeps the
// fallback if the font is not ready within ~100ms instead of swapping later.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "optional",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Saasible | AI Growth Agency for Consumer Brands",
    template: "%s | Saasible",
  },
  description:
    "Saasible builds AI agents and CRM lifecycle systems for consumer brands worldwide. Lead generation, WhatsApp, SMS, RCS, email and voice AI, founded by Vinod Yadav.",
  keywords: [
    "AI growth agency",
    "AI agency for consumer brands",
    "CRM lifecycle marketing agency",
    "customer retention agency",
    "lead generation agency",
    "WhatsApp marketing agency",
    "AI agents for ecommerce",
    "WhatsApp AI agent",
    "voice AI agent for business",
    "SMS and email lifecycle marketing",
  ],
  authors: [{ name: "Vinod Yadav", url: "https://saasible.in" }],
  metadataBase: new URL("https://saasible.in"),
  // No site-wide canonical: a shared one told Google every page was a copy of the homepage.
  // Pages that need an explicit canonical set it in their own metadata.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saasible.in",
    title: "Saasible | AI Growth Agency for Consumer Brands",
    description:
      "Saasible builds AI agents and CRM lifecycle systems for consumer brands worldwide. Lead generation, WhatsApp, SMS, RCS, email and voice AI, founded by Vinod Yadav.",
    siteName: "Saasible",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saasible | AI Growth Agency for Consumer Brands",
    description:
      "Saasible builds AI agents and CRM lifecycle systems for consumer brands worldwide. Lead generation, WhatsApp, SMS, RCS, email and voice AI, founded by Vinod Yadav.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  other: {
    "google-adsense-account": "ca-pub-8127414846194241",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vinod Yadav",
  jobTitle: "Founder, Saasible",
  description:
    "Founder of Saasible, an AI growth agency for consumer brands.",
  url: "https://saasible.in/about",
  sameAs: ["https://www.linkedin.com/in/yuvinod/", "https://vinod820.substack.com/"],
  knowsAbout: [
    "WhatsApp Business API",
    "Conversational AI",
    "RCS Messaging",
    "Customer Success",
    "Enterprise Growth",
    "CRM Lifecycle Marketing",
    "Lead Generation",
    "AI Agents",
    "CPaaS",
    "Messaging Strategy",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Saasible",
    url: "https://saasible.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en">
      <head>
        {/* Google AdSense: plain script tag so it is in the server-rendered <head> on every page */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8127414846194241"
          crossOrigin="anonymous"
        />
      </head>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}

      {/* Google Ads Conversion Tag */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-17421464447"
        strategy="lazyOnload"
      />
      <Script id="google-ads" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-17421464447');
        `}
      </Script>

      {/* Datafast Analytics */}
      <Script
        src="https://datafa.st/js/script.js"
        data-website-id="dfid_Cyet9KSRTG1cTeIEHUWcN"
        data-domain="saasible.in"
        strategy="lazyOnload"
      />

      <body
        className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Navbar />
        <SmoothScroll>
          <main className="min-h-screen">{children}</main>
        </SmoothScroll>
        <Footer />
        <WhatsAppButton />
        <LeadWidget />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
