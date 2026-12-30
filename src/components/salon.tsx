import Image from "next/image";
import { PhotoAlbum } from "@/app/gallery/photo-album";
import { site, type SiteSettings } from "@/data";
import { CategoryIcon } from "./category-icon";
import { Locations } from "./structured-data";
import { links } from "./links";
import { Footer, Header } from "./site-shell";
import "./salon.css";

async function About({ settings }: { settings: SiteSettings }) {
  const [salon, home, gallery] = await Promise.all([site.getSalon(), site.getHome(), site.getGallery()]);
  const photos = gallery.flatMap(album => album.photos.slice(0, 1)).slice(0, 4);
  return (
    <>
      <section className="salon-intro">
        <div className="relative">
          <Image unoptimized fill loading="eager" src={salon.image} alt="" className="object-cover" />
        </div>
        <div className="salon-copy">
          <div className="eyebrow">О салоне</div>
          <h1><em>{settings.name}</em> в Омске</h1>
          <p>{salon.description}</p>
          <p>Пока варится кофе, можно рассмотреть роспись на фарфоре, полистать альбомы и выбрать что-нибудь для себя или в подарок.</p>
        </div>
      </section>
      <section>
        <div className="tools flex items-center">
          <h2>Что есть в салоне</h2>
          <a href={links.catalog}>Весь каталог</a>
        </div>
        <div className="sections grid">
          {home.categories.map(({ name, icon }) => (
            <a key={name} href={links.catalog + "?category=" + encodeURIComponent(name)}>
              <CategoryIcon icon={icon} />{name}
            </a>
          ))}
        </div>
      </section>
      <div className="salon-stories">
        <section>
          <div className="relative">
            <Image fill unoptimized src={salon.postcards} alt="Открытки с видами города" className="object-cover" />
          </div>
          <div className="salon-copy">
            <h2>Омск на открытках</h2>
            <p>Узнаёте знакомую улицу? В серии «Город Омск на почтовых открытках» можно разглядеть старые вывески, фасады и прохожих.</p>
            <a className="salon-link" href={links.catalog + "?category=" + encodeURIComponent("Открытки")}>Смотреть открытки</a>
          </div>
        </section>
        <section>
          <div className="relative">
            <Image fill unoptimized src={home.cafe.image} alt="Капучино в фарфоровой чашке" className="object-cover" />
          </div>
          <div className="salon-copy">
            <h2>Кофейня в салоне</h2>
            <p>На Ленина, 22 можно сделать паузу в прогулке по Омску. Выберите столик среди старинных вещей и закажите кофе или чай.</p>
            <a className="salon-link" href={links.menu}>Меню кофейни</a>
          </div>
        </section>
      </div>
      <section>
        <div className="tools flex items-center">
          <h2>Загляните к нам</h2>
          <a href={links.gallery}>Вся галерея</a>
        </div>
        {photos.length > 0 && <PhotoAlbum albums={[{ title: "Загляните к нам", photos }]} preview="strip" />}
        <a className="salon-action" href={links.contacts}>Как нас найти</a>
      </section>
    </>
  );
}

function Contacts({ settings }: { settings: SiteSettings }) {
  const points = settings.branches.map(branch => branch.point).join("~");
  const map = new URLSearchParams({ ll: "73.37334,54.98556", z: "14", pt: points });
  return (
    <>
      <Locations settings={settings} />
      <h1>Контакты <em>· {settings.city}</em></h1>
      <div className="branches">
        {settings.branches.map(branch => {
          const guide = branch.directions?.photos.length ? branch.directions : null;
          const album = guide ?? branch.album;
          return (
            <section key={branch.address}>
              <div className="eyebrow">{branch.cafe ? "Салон и кофейня" : "Антикварный салон"}</div>
              <h2>{branch.address}</h2>
              {branch.hours && <p>{branch.hours}</p>}
              {branch.phone && <a href={"tel:" + branch.phone.replace(/[^+0-9]/g, "")}>{branch.phone}</a>}
              {album.photos.length > 0 && <>
                <h3>{guide ? "Как пройти" : "Фото салона"}</h3>
                <PhotoAlbum albums={[album]} preview="branch" />
              </>}
              <div className="branch-links">
                <a className="salon-action" data-route href={branch.route} target="_blank" rel="noopener"
                  aria-label={"Построить маршрут — " + branch.address}>Построить маршрут</a>
                <a className="salon-link" href={branch.map} target="_blank" rel="noopener"
                  aria-label={"На карте — " + branch.address}>На карте</a>
              </div>
            </section>
          );
        })}
      </div>
      <iframe className="branch-map" title="Оба филиала на Яндекс Картах"
        src={"https://yandex.ru/map-widget/v1/?" + map} loading="lazy" allowFullScreen />
    </>
  );
}

export async function Salon({ page }: { page: "about" | "contacts" }) {
  const settings = await site.getSettings();
  return (
    <>
      <Header settings={settings} active={page} />
      <main id="main" tabIndex={-1} className="salon">
        {page === "about" ? <About settings={settings} /> : <Contacts settings={settings} />}
      </main>
      <Footer settings={settings} />
    </>
  );
}
