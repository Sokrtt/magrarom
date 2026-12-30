import { Locations } from "./structured-data";
import Image from "next/image";
import { site } from "@/data";
import { BranchInfo } from "./branch-info";
import { links } from "./links";
import { Footer, Header } from "./site-shell";
import "./salon.css";

function Interior({ src }: { src: string }) {
  return (
    <div className="image relative">
      <Image fill unoptimized src={src} alt="" className="object-cover" />
    </div>
  );
}

export async function Salon({ page }: { page: "about" | "contacts" }) {
  const [settings, salon] = await Promise.all([site.getSettings(), site.getSalon()]);
  const about = page === "about";

  return (
    <>
      {!about && <Locations settings={settings} />}
      <Header settings={settings} active={page} />
      <main id="main" tabIndex={-1} className="salon">
        {about && (
          <section className="layout grid items-center overflow-hidden">
            <Interior src={salon.image} />
            <div className="copy">
              <div className="eyebrow">О салоне</div>
              <h1><em>{settings.name}</em> в Омске</h1>
              <p>{salon.description}</p>
              <a className="link" href={links.catalog}>Смотреть каталог</a>
            </div>
          </section>
        )}
        <BranchInfo city={settings.city} branches={settings.branches} heading={about ? "h2" : "h1"} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
