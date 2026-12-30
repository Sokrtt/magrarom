import { selection } from "./selection";
import { cafeInvitation, news, publications, type NewsSummary, type Publication } from "./news";
import { cafe, type CafeData } from "./cafe";
import { gallery, branchPhotos, type Album } from "./gallery";
import { products, omskAlbums } from "./products";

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
  {
    address: "ул. Ленина, 22", id: "lenina", cafe: false, point: "73.377246,54.979758",
    guide: {
      title: "От Юбилейного моста",
      text: "Перейдите по мосту с Любинского проспекта на южный берег Оми. Продолжайте по улице Ленина до дома № 22.",
    },
  },
  {
    address: "ул. Интернациональная, 35", id: "international", cafe: true, point: "73.369432,54.991364",
    guide: {
      title: "От Соборной площади",
      text: "Выйдите с площади на Интернациональную улицу. Салон и кофейня находятся в доме № 35.",
    },
  },
].map(({ address, ...details }) => {
  const destination = encodeURIComponent(city + ", " + address);
  return {
    address, ...details, ...branchPhotos[details.id],
    map: "https://yandex.ru/maps/?text=" + destination,
    route: "https://yandex.ru/maps/?rtext=~" + destination,
  };
});

export interface SiteSettings {
  name: string;
  description: string;
  city: string;
  branches: {
    id: string;
    address: string;
    cafe: boolean;
    album: Album;
    guide: { title: string; text: string };
    directions?: Album;
    hours?: string;
    phone?: string;
    map: string;
    route: string;
    point: string;
  }[];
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
  albums: Product[];
  description: string;
  image: string;
}

export interface SiteSource {
  getSalon(): Promise<SalonInfo>;
  getSettings(): Promise<SiteSettings>;
  getGallery(): Promise<Album[]>;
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
      description: "Сначала мы открыли антикварный салон. Потом нам захотелось, чтобы среди старинных вещей можно было устроиться за столиком и выпить чашку кофе. Так у нас появилась кофейня.",
      albums: omskAlbums.map(summary),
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
    return [...branches.map(branch => branch.album), ...gallery].filter(album => album.photos.length);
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
        description: "Кофе, чай и сезонные напитки на Интернациональной, 35",
        image: cafe.image,
      },
    };
  },
};
