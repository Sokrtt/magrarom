import { Locations } from "./structured-data";
import Image from "next/image";
import { site } from "@/data";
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
        {!about && <h1 className="sr-only">Контакты салона {settings.name}</h1>}
        <div className="branches">
          {settings.branches.map(branch => (
            <section key={branch.address} className="layout grid items-center overflow-hidden">
              <div className="copy">
                <div className="eyebrow">В гостях у нас</div>
                <h2 className="address">
                  {settings.city}, <a href={branch.map} target="_blank" rel="noopener"
                    aria-label={branch.address + " на Яндекс Картах"}>
                    {branch.address.replace(/^ул\. /, "")}
                  </a>
                </h2>
                <a className="link" data-route href={branch.route} target="_blank" rel="noopener"
                  aria-label={"Построить маршрут — " + branch.address}>
                  Построить маршрут
                </a>
              </div>
              <Interior src={branch.image} />
            </section>
          ))}
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
