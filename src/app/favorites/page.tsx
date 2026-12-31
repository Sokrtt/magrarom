import { connection } from "next/server";
import { site } from "@/data";
import { Footer, Header } from "@/components/site-shell";
import { CatalogContent } from "../catalog/catalog-content";
import "../catalog/catalog.css";

export const metadata = { title: "Избранное · АнтикварЪ", robots: { index: false } };

export default async function FavoritesPage() {
  await connection();
  const settings = await site.getSettings();
  return (
    <>
      <Header settings={settings} />
      <main id="main" tabIndex={-1} className="catalog">
        <CatalogContent savedOnly />
      </main>
      <Footer settings={settings} />
    </>
  );
}
