import { FavoritesLink } from "./favorites";
import type { SiteSettings } from "@/data";
import { links } from "./links";
import { Navigation } from "./navigation";

function Brand({ name }: { name: string }) {
  return <a className="brand block shrink-0" href="/" aria-label={name + " · Главная"} />;
}

export function Header({ settings, active }: { settings: Pick<SiteSettings, "name" | "market">; active?: "catalog" | "cafe" | "contacts" | "news" | "gallery" | "about" }) {
  return (
    <header id="top" className="relative flex items-center justify-between">
      <Brand name={settings.name} />
      <Navigation>
        <a aria-current={active === "catalog" ? "page" : undefined} href={links.catalog}>Каталог</a>
        <a aria-current={active === "about" ? "page" : undefined} href={links.about}>О салоне</a>
        <a aria-current={active === "gallery" ? "page" : undefined} href={links.gallery}>Галерея</a>
        <a aria-current={active === "news" ? "page" : undefined} href={links.news}>Новости</a>
        <a aria-current={active === "contacts" ? "page" : undefined} href={links.contacts}>Контакты</a>
        <a className="mobile-market" href="/favorites">Избранное</a>
        <a className="mobile-market" href={settings.market} target="_blank" rel="noopener">Наши лоты на Мешке</a>
      </Navigation>
      <FavoritesLink />
      <a className="coffeeLink flex items-center" href={links.cafe} aria-current={active === "cafe" ? "location" : undefined}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9h15v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7ZM18 10h1a3 3 0 0 1 0 6h-1M2 22h18M6 6Q4 5 6 2M11 6Q9 5 11 2M16 6Q14 5 16 2"/>
        </svg>
        Кофейня
      </a>
      <a className="market" href={settings.market} target="_blank" rel="noopener">Наши лоты на Мешке</a>
    </header>
  );
}

export function Footer({ settings }: { settings: Pick<SiteSettings, "name" | "city" | "market"> & { branches: Pick<SiteSettings["branches"][number], "address" | "map">[] } }) {
  return (
    <footer>
      <div><Brand name={settings.name} />Салон и кофейня в Омске
        <a href="/privacy">Политика конфиденциальности</a>
      </div>
      <div>
        <span className="label">Адреса · {settings.city}</span>
        {settings.branches.map(branch => (
          <a key={branch.address} href={branch.map} target="_blank" rel="noopener"
            aria-label={branch.address + " на Яндекс Картах"}>
            {branch.address}
          </a>
        ))}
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
