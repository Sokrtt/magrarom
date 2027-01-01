import { pageMetadata } from "@/data/seo";
import { catalogQuery } from "@/data/catalog";
import { CatalogContent } from "./catalog-content";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props) {
  return pageMetadata("/catalog", Object.keys(await searchParams).length > 0);
}

export default async function CatalogPage({ searchParams }: Props) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (value !== undefined) params.set(key, Array.isArray(value) ? value[0] : value);
  }
  return <CatalogContent query={catalogQuery(params)} savedOnly={params.get("favorites") === "1"} />;
}
