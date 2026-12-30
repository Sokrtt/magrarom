import type { Metadata } from "next";

export const origin = "https://magrarom.ru";
export const indexable = process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

const pages = {
  "/": ["Антикварный салон и кофейня в Омске", "Новые поступления антиквариата и винтажа, выбор салона, кофейня и новости салона «АнтикварЪ».", "room"],
  "/catalog": ["Коллекция салона", "Фарфор, серебро, эмаль, монеты и старинная техника в Омске. Поиск по названию и артикулу, выбор категории и цены.", "0"],
  "/about": ["О салоне", "Два антикварных салона в Омске. Открытки, монеты и фарфор, кофейня на Ленина, 22 и маршруты до обоих филиалов.", "drinks"],
  "/contacts": ["Контакты и адреса филиалов", "Как добраться до салонов «АнтикварЪ» в Омске на Ленина, 22 и Интернациональной, 35. Выбор филиала и маршрут на карте.", "salon"],
  "/gallery": ["Галерея", "Фотографии интерьеров салона и кофейни «АнтикварЪ» в Омске. Альбомы с полноэкранным просмотром.", "room"],
  "/cafe": ["Кофейня в салоне", "Кофе и чай среди антиквариата на Ленина, 22 в Омске. Напитки, меню и маршрут до кофейни.", "coffee"],
  "/cafe/menu": ["Меню кофейни", "Меню кофейни «АнтикварЪ» в Омске. Выберите напиток и посмотрите состав, объём и цену.", "pour"],
  "/news": ["Новости салона", "Публикации о коллекции, событиях салона и новинках кофейни «АнтикварЪ» в Омске.", "tea"],
};

export const publicPaths = Object.keys(pages);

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
