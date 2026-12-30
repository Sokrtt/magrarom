import type { ReactNode } from "react";
import { site } from "@/data";
import { Header, Footer } from "@/components/site-shell";
import "./catalog.css";

export default async function CatalogLayout({ children }: { children: ReactNode }) {
  const settings = await site.getSettings();
  return (
    <>
      <Header settings={settings} active="catalog" />
      <main id="main" tabIndex={-1} className="catalog">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
