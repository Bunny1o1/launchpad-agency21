import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/json-ld";

export const metadata: Metadata = {
  title: { absolute: "Book a Free Lifecycle Growth Call | Saasible" },
  description:
    "Book a free 30-minute lifecycle growth call with Saasible to audit your WhatsApp, SMS, email and AI agent funnel.",
  alternates: { canonical: "/book" },
  openGraph: { title: "Book a Free Lifecycle Growth Call | Saasible", description: "Book a free 30-minute lifecycle growth call with Saasible to audit your WhatsApp, SMS, email and AI agent funnel.", url: "https://saasible.in/book" },
  twitter: { title: "Book a Free Lifecycle Growth Call | Saasible", description: "Book a free 30-minute lifecycle growth call with Saasible to audit your WhatsApp, SMS, email and AI agent funnel." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Book a call", path: "/book" }]} />
      {children}
    </>
  );
}
