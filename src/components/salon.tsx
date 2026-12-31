import Link from "next/link";
import { BranchInfo } from "./branch-info";
import { BranchMap } from "./branch-map";
import Image from "next/image";
import { PhotoAlbum } from "@/app/gallery/photo-album";
import { site, type SiteSettings } from "@/data";
import { ProductCard } from "./products";
import { Shelf } from "./shelf";
import { CategoryIcon } from "./category-icon";
import { Locations } from "./structured-data";
import { links } from "./links";
import { Footer, Header } from "./site-shell";
import "./salon.css";

async function About({ settings }: { settings: SiteSettings }) {
  const [salon, home, gallery, collections] = await Promise.all([site.getSalon(), site.getHome(), site.getGallery(), site.getCollections()]);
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
          <Link prefetch={false} href={links.catalog}>Весь каталог</Link>
        </div>
        <div className="sections grid">
          {home.categories.map(({ name, icon }) => (
            <Link prefetch={false} key={name} href={links.catalog + "?category=" + encodeURIComponent(name)}>
              <CategoryIcon icon={icon} />{name}
            </Link>
          ))}
        </div>
      </section>
      <section className="salon-coffee">
        <div className="salon-copy">
          <h2>Кофейня на Интернациональной</h2>
          <p>За кофе и чаем приходите в нашу кофейню на Интернациональной, 35. В салоне на Ленина, 22 мы тоже можем приготовить вам кофе.</p>
          <Link prefetch={false} className="salon-link" href={links.menu}>Меню кофейни</Link>
        </div>
        <div className="relative">
          <Image fill unoptimized src={home.cafe.image} alt="Капучино в фарфоровой чашке" className="object-cover" />
        </div>
      </section>
      {collections.map(group => (
        <Shelf key={group.slug} title={group.title} tools={
          <Link prefetch={false} href={links.catalog + "?collection=" + group.slug}>Вся подборка</Link>
        }>
          {group.items.map(item => <ProductCard key={item.id} item={item} />)}
        </Shelf>
      ))}
      <section>
        <div className="tools flex items-center">
          <h2>Загляните к нам</h2>
          <Link prefetch={false} href={links.gallery}>Вся галерея</Link>
        </div>
        {photos.length > 0 && <PhotoAlbum albums={[{ title: "Загляните к нам", photos }]} preview="strip" />}
        <Link prefetch={false} className="salon-action" href={links.contacts}>Как нас найти</Link>
      </section>
    </>
  );
}

function Contacts({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <Locations settings={settings} />
      <h1>Контакты <em>· {settings.city}</em></h1>
      <div className="branches">
        {settings.branches.map(branch => <BranchInfo key={branch.id} branch={branch} />)}
      </div>
      <BranchMap branches={settings.branches} />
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
