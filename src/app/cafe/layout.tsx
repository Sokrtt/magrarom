import type { ReactNode } from "react";
import { site } from "@/data";
import { Footer, Header } from "@/components/site-shell";
import "./cafe.css";

export default async function CafeLayout({ children }: { children: ReactNode }) {
  const settings = await site.getSettings();
  return (
    <>
      <Header settings={settings} active="cafe" />
      <main id="main" tabIndex={-1} className="cafe">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
