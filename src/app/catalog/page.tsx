import { pageMetadata } from "@/data/seo";
import { connection } from "next/server";
import { site } from "@/data";
import { Catalog } from "./catalog";

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return pageMetadata("/catalog", Object.keys(await searchParams).length > 0);
}

export default async function CatalogPage() {
  await connection();
  const [products, categories, collections] = await Promise.all([site.getCatalog(), site.getCategories(), site.getCollections()]);
  return (
    <>
      <div className="crumb"><a href="/">Главная</a>　/　Каталог</div>
      <Catalog products={products} categories={categories}
        collections={collections.map(({ slug, title, items }) => ({ slug, title, ids: items.map(item => item.id) }))} />
    </>
  );
}
