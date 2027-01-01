import { Suspense } from "react";
import { site } from "@/data";
import { Footer, Header } from "@/components/site-shell";
import { CatalogContent } from "../catalog/catalog-content";
import "../catalog/catalog.css";

export const metadata = { title: "Избранное · АнтикварЪ", robots: { index: false } };

export default async function FavoritesPage() {
  const settings = await site.getSettings();
  return (
    <>
      <Header settings={settings} />
      <main id="main" tabIndex={-1} className="catalog">
        <Suspense fallback={<p role="status" className="py-12">Загружаем избранное…</p>}>
          <CatalogContent savedOnly />
        </Suspense>
      </main>
      <Footer settings={settings} />
    </>
  );
}
