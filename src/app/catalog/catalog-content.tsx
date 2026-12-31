import { site } from "@/data";
import { Catalog } from "./catalog";

export async function CatalogContent({ savedOnly = false }: { savedOnly?: boolean }) {
  const [products, categories, collections] = await Promise.all([site.getCatalog(), site.getCategories(), site.getCollections()]);
  return (
    <>
      <div className="crumb"><a href="/">Главная</a>　/　{savedOnly ? <><a href="/catalog">Каталог</a>　/　Избранное</> : "Каталог"}</div>
      <Catalog savedOnly={savedOnly} products={products} categories={categories}
        collections={collections.map(({ slug, title, items }) => ({ slug, title, ids: items.map(item => item.id) }))} />
    </>
  );
}
