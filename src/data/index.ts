import { products } from "./products";

export interface Product {
  id: number;
  name: string;
  category: string;
  priceKopecks: number | null;
  image: string;
}

export interface Category {
  name: string;
  icon: "porcelain" | "camera" | "silver" | "coins" | "enamel" | "box";
}

export interface SiteSettings {
  name: string;
  description: string;
  city: string;
  address: string;
  map: string;
  market: string;
}

export interface HomeData {
  products: Product[];
  categories: Category[];
  forHome: number[];
  news: { id: number; title: string; date: string; image: string }[];
  cafe: { title: string; description: string; image: string };
}

export interface SiteSource {
  getSettings(): Promise<SiteSettings>;
  getHome(): Promise<HomeData>;
}

export const site: SiteSource = {
  async getSettings() {
    return {
      name: "АнтикварЪ",
      description: "Антикварный салон и кофейня в Омске",
      city: "Омск",
      address: "ул. Ленина, 22",
      map: "https://yandex.ru/maps/?text=Омск%20Ленина%2022",
      market: "https://meshok.net/info/2353438/lots",
    };
  },
  async getHome() {
    return {
      products,
      categories: [
        { name: "Фарфор", icon: "porcelain" },
        { name: "Техника", icon: "camera" },
        { name: "Серебро", icon: "silver" },
        { name: "Нумизматика", icon: "coins" },
        { name: "Эмаль", icon: "enamel" },
        { name: "Для дома", icon: "box" },
      ],
      forHome: [12, 3, 14, 9, 11, 0, 13, 4],
      news: [
        { id: 0, title: "Европейский фарфор в салоне", date: "2025-12-14", image: "/demo/tea.webp" },
        { id: 1, title: "Новое пространство салона", date: "2025-08-31", image: "/demo/salon.webp" },
        { id: 2, title: "Летние напитки в кофейне", date: "2025-05-22", image: "/demo/drinks.webp" },
      ],
      cafe: {
        title: "Кофейня в салоне",
        description: "Кофе, чай и сезонные напитки на Ленина, 22",
        image: "/demo/coffee.webp",
      },
    };
  },
};
