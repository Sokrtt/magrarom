import { selection } from "./selection";
import { cafeInvitation, news, publications, type NewsSummary, type Publication } from "./news";
import { cafe, type CafeData } from "./cafe";
import { gallery, type GalleryPhoto } from "./gallery";
import { products } from "./products";

export interface Product {
  id: number;
  slug: string;
  sku: string;
  name: string;
  category: string;
  priceKopecks: number | null;
  image: string;
  status?: "available" | "sold";
}

export interface ProductDetails extends Product {
  description: string;
  otherImages?: string[];
  meshokUrl?: string;
}

export interface Category {
  name: string;
  icon: "porcelain" | "camera" | "silver" | "coins" | "enamel" | "box";
}

const city = "Омск";
const branches = [
  { address: "ул. Ленина, 22", image: "/demo/salon.webp" },
  { address: "ул. Интернациональная, 35", image: "/demo/room.webp" },
].map(({ address, image }) => {
  const destination = encodeURIComponent(city + ", " + address);
  return {
    address, image,
    map: "https://yandex.ru/maps/?text=" + destination,
    route: "https://yandex.ru/maps/?rtext=~" + destination,
  };
});

export interface SiteSettings {
  name: string;
  description: string;
  city: string;
  branches: { address: string; image: string; map: string; route: string }[];
  market: string;
}

export interface HomeData {
  products: Product[];
  categories: Category[];
  selection: { title: string; items: Product[] };
  news: NewsSummary[];
  cafe: { title: string; description: string; image: string };
}

export interface SalonInfo {
  description: string;
  image: string;
}

export interface SiteSource {
  getSalon(): Promise<SalonInfo>;
  getSettings(): Promise<SiteSettings>;
  getGallery(): Promise<GalleryPhoto[]>;
  getNews(): Promise<NewsSummary[]>;
  getPublication(slug: string): Promise<Publication | null>;
  getCafeInvitation(): Promise<{ image: string; description: string }>;
  getCafe(): Promise<CafeData>;
  getCatalog(): Promise<Product[]>;
  getProduct(slug: string): Promise<{ item: ProductDetails; related: Product[] } | null>;
  getHome(): Promise<HomeData>;
}

function summary({ id, slug, sku, name, category, priceKopecks, image, status }: ProductDetails): Product {
  return { id, slug, sku, name, category, priceKopecks, image, status };
}

export const site: SiteSource = {
  async getSalon() {
    return {
      description: "На старой открытке можно узнать знакомую улицу, а на обороте найти несколько строк из чьей-то жизни. В наших салонах собирают открытки, монеты и фарфор. На Ленина, 22 можно ещё и выпить кофе.",
      image: "/demo/drinks.webp",
    };
  },
  async getSettings() {
    return {
      name: "АнтикварЪ",
      description: "Антикварный салон и кофейня в Омске",
      city,
      branches,
      market: "https://meshok.net/info/2353438/lots",
    };
  },
  async getGallery() {
    return gallery;
  },
  async getNews() {
    return news;
  },
  async getPublication(slug) {
    return publications.find(article => article.slug === slug) ?? null;
  },
  async getCafeInvitation() {
    return cafeInvitation;
  },
  async getCafe() {
    return cafe;
  },
  async getCatalog() {
    return products.map(summary);
  },
  async getProduct(slug) {
    const item = products.find(product => product.slug === slug);
    if (!item) return null;
    const related = products
      .filter(product => product.id !== item.id)
      .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
      .slice(0, 4)
      .map(summary);
    return { item, related };
  },
  async getHome() {
    const bySku = new Map(products.map(item => [item.sku, item]));
    return {
      products: products.map(summary),
      categories: [
        { name: "Фарфор", icon: "porcelain" },
        { name: "Техника", icon: "camera" },
        { name: "Серебро", icon: "silver" },
        { name: "Нумизматика", icon: "coins" },
        { name: "Эмаль", icon: "enamel" },
        { name: "Для дома", icon: "box" },
      ],
      selection: {
        title: selection.title,
        items: [...new Set(selection.skus)].flatMap(sku => {
          const item = bySku.get(sku);
          return item && item.status !== "sold" ? [summary(item)] : [];
        }),
      },
      news: news.slice(0, 3),
      cafe: {
        title: cafe.title,
        description: "Кофе, чай и сезонные напитки на Ленина, 22",
        image: cafe.image,
      },
    };
  },
};
