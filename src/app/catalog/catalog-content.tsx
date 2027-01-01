import Link from "next/link";
import { site } from "@/data";
import { Catalog } from "./catalog";

export async function CatalogContent({ savedOnly = false, query = "" }: { savedOnly?: boolean; query?: string }) {
  const initial = await site.getCatalogPage(query, savedOnly ? [] : undefined);
  return (
    <>
      <div className="crumb"><Link prefetch={false} href="/">Главная</Link>　/　{savedOnly ? <><Link prefetch href="/catalog">Каталог</Link>　/　Избранное</> : "Каталог"}</div>
      <Catalog savedOnly={savedOnly} initial={initial} />
    </>
  );
}
