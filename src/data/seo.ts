import type { Metadata } from "next";

const productionOrigin = "https://magrarom.ru";
export const origin = new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || productionOrigin).origin;
export const indexable = process.env.NODE_ENV === "production" && origin === productionOrigin
  && process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

const pages = {
  "/privacy": ["Политика конфиденциальности", "Как на сайте салона «АнтикварЪ» работают избранное, поиск и статистика посещений.", "room"],
  "/": ["Антикварный салон и кофейня в Омске", "Новые поступления антиквариата и винтажа, выбор салона, кофейня и новости салона «АнтикварЪ».", "room"],
  "/catalog": ["Коллекция салона", "Фарфор, серебро, эмаль, монеты и старинная техника в Омске. Поиск по названию и артикулу, выбор категории и цены.", "0"],
  "/about": ["О салоне", "Два антикварных салона в Омске. Открытки, монеты и фарфор, альбомы об Омске и кофейня на Интернациональной, 35.", "drinks"],
  "/contacts": ["Контакты и адреса филиалов", "Как добраться до салонов «АнтикварЪ» в Омске на Ленина, 22 и Интернациональной, 35. Фото филиалов, схема центра города и ссылки на маршруты в Яндекс Картах.", "salon"],
  "/gallery": ["Галерея", "Фотографии интерьеров салона и кофейни «АнтикварЪ» в Омске. Альбомы с полноэкранным просмотром.", "room"],
  "/cafe": ["Кофейня в салоне", "Кофе и чай среди антиквариата на Интернациональной, 35 в Омске. Напитки, меню и маршрут до кофейни.", "coffee"],
  "/cafe/menu": ["Меню кофейни", "Меню кофейни «АнтикварЪ» на Интернациональной, 35 в Омске. Выберите напиток и посмотрите состав, объём и цену.", "pour"],
  "/news": ["Новости салона", "Публикации о коллекции, событиях салона и новинках кофейни «АнтикварЪ» в Омске.", "tea"],
};

export const publicPaths = Object.keys(pages).filter(path => path !== "/privacy");

export function pageMetadata(path: keyof typeof pages, filtered = false) {
  const [title, description, photo] = pages[path];
  return metadataFor(path, title, description, "/demo/" + photo + ".webp", filtered);
}

export function metadataFor(path: string, heading: string, description: string, image: string, filtered = false): Metadata {
  const title = heading + " · АнтикварЪ";
  const url = origin + path;
  return {
    title, description,
    robots: { index: indexable && !filtered, follow: indexable },
    alternates: { canonical: url },
    openGraph: {
      type: path.startsWith("/news/") ? "article" : "website",
      title, description, url, locale: "ru_RU", siteName: "АнтикварЪ", images: [origin + image],
    },
  };
}
