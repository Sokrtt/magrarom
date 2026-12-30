import type { SiteSettings } from "@/data";
import { origin } from "@/data/seo";

export function Schema({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Breadcrumbs({ section, title, path }: { section: "catalog" | "news"; title: string; path: string }) {
  const entries = [
    ["Главная", "/"],
    [section === "catalog" ? "Каталог" : "Новости", "/" + section],
    [title, path],
  ];
  return <Schema data={{
    "@type": "BreadcrumbList",
    itemListElement: entries.map(([name, url], index) => ({
      "@type": "ListItem", position: index + 1, name, item: origin + url,
    })),
  }} />;
}

export function Locations({ settings, cafe = false }: { settings: SiteSettings; cafe?: boolean }) {
  const branches = cafe ? settings.branches.filter(branch => branch.cafe) : settings.branches;
  return branches.map(branch => (
    <Schema key={branch.address} data={{
      "@type": cafe ? "CafeOrCoffeeShop" : "LocalBusiness",
      name: settings.name,
      url: origin + (cafe ? "/cafe" : "/contacts"),
      hasMenu: cafe ? origin + "/cafe/menu" : undefined,
      address: {
        "@type": "PostalAddress", addressCountry: "RU",
        addressLocality: settings.city, streetAddress: branch.address,
      },
    }} />
  ));
}
