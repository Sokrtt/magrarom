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
const branches = ["ул. Ленина, 22", "ул. Интернациональная, 35"].map(address => {
  const destination = encodeURIComponent(city + ", " + address);
  return {
    address,
    map: "https://yandex.ru/maps/?text=" + destination,
    route: "https://yandex.ru/maps/?rtext=~" + destination,
  };
});

export interface SiteSettings {
  name: string;
  description: string;
  city: string;
  branches: { address: string; map: string; route: string }[];
  market: string;
}

export interface HomeData {
  products: Product[];
  categories: Category[];
  forHome: number[];
  news: NewsSummary[];
  cafe: { title: string; description: string; image: string };
}

export interface SalonInfo {
  description: string;
  image: string;
  visitImage: string;
  visitNote: string;
  website: string;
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
      description: "На Ленина, 22 встретились антикварный салон и кофейня. Здесь можно рассмотреть роспись на фарфоре, сравнить старые монеты или выбрать открытку с видом города.",
      image: "/demo/drinks.webp",
      visitImage: "/demo/salon.webp",
      visitNote: "Перед визитом уточните время работы салона и кофейни на действующем сайте.",
      website: "https://magrarom.ru/",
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
      forHome: [12, 3, 14, 9, 11, 0, 13, 4],
      news: news.slice(0, 3),
      cafe: {
        title: cafe.title,
        description: "Кофе, чай и сезонные напитки на Ленина, 22",
        image: cafe.image,
      },
    };
  },
};
