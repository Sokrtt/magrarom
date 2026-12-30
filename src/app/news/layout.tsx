import type { ReactNode } from "react";
import { site } from "@/data";
import { Footer, Header } from "@/components/site-shell";
import "./news.css";

export default async function NewsLayout({ children }: { children: ReactNode }) {
  const settings = await site.getSettings();
  return (
    <>
      <Header settings={settings} active="news" />
      <main id="main" tabIndex={-1} className="publications">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
