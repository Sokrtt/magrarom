import type { SiteSettings } from "@/data";
import { links } from "./links";
import { Navigation } from "./navigation";

function Brand({ name }: { name: string }) {
  return <a className="brand block shrink-0" href="/" aria-label={name + " · Главная"} />;
}

export function Header({ settings, catalog = false, cafe = false }: { settings: SiteSettings; catalog?: boolean; cafe?: boolean }) {
  return (
    <header id="top" className="relative flex items-center justify-between">
      <Brand name={settings.name} />
      <Navigation>
        <a aria-current={catalog ? "page" : undefined} href={links.catalog}>Каталог</a>
        <a href={links.about}>О салоне</a>
        <a href={links.gallery}>Галерея</a>
        <a href={links.news}>Новости</a>
        <a href={links.contacts}>Контакты</a>
        <a className="mobile-market" href={settings.market} target="_blank" rel="noopener">Наши лоты на Мешке</a>
      </Navigation>
      <a className="coffeeLink flex items-center" href={links.cafe} aria-current={cafe ? "location" : undefined}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9h15v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7ZM18 10h1a3 3 0 0 1 0 6h-1M2 22h18M6 6Q4 5 6 2M11 6Q9 5 11 2M16 6Q14 5 16 2"/>
        </svg>
        Кофейня
      </a>
      <a className="market" href={settings.market} target="_blank" rel="noopener">Наши лоты на Мешке</a>
    </header>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer>
      <div><Brand name={settings.name} />Салон и кофейня в Омске</div>
      <div>
        <span className="label">Визит</span>
        {settings.city}, {settings.address}
        <a href={settings.map} target="_blank" rel="noopener">Яндекс Карты</a>
      </div>
      <div>
        <a href={links.catalog}>Каталог</a>
        <a href={links.menu}>Меню кофейни</a>
        <a href={links.news}>Новости</a>
      </div>
      <div>
        <a href={settings.market} target="_blank" rel="noopener">Лоты на Мешке</a>
        <a className="text-center" href="#top">Наверх</a>
      </div>
    </footer>
  );
}
