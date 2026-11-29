import type { Metadata } from "next";

const title = "Services & Pricing: Lifecycle Audit, AI Growth Build, Growth Retainer";
const description =
  "Three ways to work with Saasible: a $400 Lifecycle Audit, a 30-day AI Growth Build from $2,500, or a Growth Retainer from $1,500/month. INR pricing for brands in India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `${title} | Saasible`, description, url: "https://saasible.in/services" },
  twitter: { title: `${title} | Saasible`, description },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
