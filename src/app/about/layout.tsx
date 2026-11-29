import type { Metadata } from "next";
import { Breadcrumbs, JsonLd, FOUNDER } from "@/components/json-ld";

export const metadata: Metadata = {
  title: { absolute: "About Vinod Yadav, Founder of Saasible" },
  description:
    "Meet Vinod Yadav, founder of Saasible: 8+ years in enterprise messaging, customer success and lifecycle growth, helping consumer brands turn clicks into repeat buyers.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Vinod Yadav, Founder of Saasible", description: "Meet Vinod Yadav, founder of Saasible: 8+ years in enterprise messaging, customer success and lifecycle growth, helping consumer brands turn clicks into repeat buyers.", url: "https://saasible.in/about" },
  twitter: { title: "About Vinod Yadav, Founder of Saasible", description: "Meet Vinod Yadav, founder of Saasible: 8+ years in enterprise messaging, customer success and lifecycle growth, helping consumer brands turn clicks into repeat buyers." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[{ name: "About", path: "/about" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            ...FOUNDER,
            jobTitle: "Founder, Saasible",
            worksFor: { "@type": "Organization", name: "Saasible", url: "https://saasible.in" },
          },
        }}
      />
      {children}
    </>
  );
}
