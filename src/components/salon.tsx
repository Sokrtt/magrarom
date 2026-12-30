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
              <div className="eyebrow">{settings.city}</div>
              <h1>Салон <em>{settings.name}</em></h1>
              <p>{salon.description}</p>
              <a className="link" href={links.catalog}>К коллекции</a>
            </div>
          </section>
        )}
        <section className="layout visit grid items-center overflow-hidden">
          <BranchInfo city={settings.city} branches={settings.branches} heading={about ? "h2" : "h1"}
            note={salon.visitNote} website={salon.website} />
          <Interior src={salon.visitImage} />
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
