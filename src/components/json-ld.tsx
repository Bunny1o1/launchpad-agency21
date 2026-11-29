const SITE = "https://saasible.in";

/** Renders one JSON-LD block. Server Component: no client JS. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so page text can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Home -> Section -> Current page breadcrumbs. Pass the trail after Home. */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${SITE}${item.path === "/" ? "" : item.path}`,
        })),
      }}
    />
  );
}

export const FOUNDER = {
  "@type": "Person",
  name: "Vinod Yadav",
  url: `${SITE}/about`,
  sameAs: ["https://www.linkedin.com/in/yuvinod/"],
};
