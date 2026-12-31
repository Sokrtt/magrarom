import { pageMetadata } from "@/data/seo";
import { connection } from "next/server";
import { CatalogContent } from "./catalog-content";

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return pageMetadata("/catalog", Object.keys(await searchParams).length > 0);
}

export default async function CatalogPage() {
  await connection();
  return <CatalogContent />;
}
