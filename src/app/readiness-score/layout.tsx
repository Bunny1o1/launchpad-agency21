import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/json-ld";

export const metadata: Metadata = {
  title: { absolute: "Free WhatsApp & Lifecycle Readiness Score | Saasible" },
  description:
    "Take the free 2-minute assessment to score your WhatsApp, SMS and CRM lifecycle readiness and spot immediate revenue leaks.",
  alternates: { canonical: "/readiness-score" },
  openGraph: { title: "Free WhatsApp & Lifecycle Readiness Score | Saasible", description: "Take the free 2-minute assessment to score your WhatsApp, SMS and CRM lifecycle readiness and spot immediate revenue leaks.", url: "https://saasible.in/readiness-score" },
  twitter: { title: "Free WhatsApp & Lifecycle Readiness Score | Saasible", description: "Take the free 2-minute assessment to score your WhatsApp, SMS and CRM lifecycle readiness and spot immediate revenue leaks." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Readiness Score", path: "/readiness-score" }]} />
      {children}
    </>
  );
}
