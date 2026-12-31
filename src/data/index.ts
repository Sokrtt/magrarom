import { shell } from "./shell";
import { collections, selection } from "./selection";
import { cafeInvitation, news, publications, type NewsSummary, type Publication } from "./news";
import { cafe, type CafeData } from "./cafe";
import { gallery, branchPhotos, type Album } from "./gallery";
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
  icon: "porcelain" | "camera" | "silver" | "coins" | "enamel" | "box" | "book" | "postcard" | "train" | "crystal";
}

const homeCategories: Category[] = [
  { name: "Фарфор", icon: "porcelain" },
  { name: "Техника", icon: "camera" },
  { name: "Серебро", icon: "silver" },
  { name: "Нумизматика", icon: "coins" },
  { name: "Эмаль", icon: "enamel" },
  { name: "Для дома", icon: "box" },
];

const catalogCategories: Category[] = [
  ...homeCategories,
  { name: "Альбомы", icon: "book" },
  { name: "Открытки", icon: "postcard" },
  { name: "Модели", icon: "train" },
  { name: "Хрусталь", icon: "crystal" },
];

export interface ProductCollection {
  slug: string;
  title: string;
  items: Product[];
}

const branches = shell.branches.map(branch => ({ ...branch, ...branchPhotos[branch.id] }));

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
  getCollections(): Promise<ProductCollection[]>;
  getCategories(): Promise<Category[]>;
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
      image: "/demo/drinks.webp",
    };
  },
  async getSettings() {
    return { ...shell, branches };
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
  async getCategories() {
    const names = new Set(products.map(product => product.category));
    const known = catalogCategories.filter(category => names.delete(category.name));
    return [...known, ...Array.from(names, (name): Category => ({ name, icon: "box" }))];
  },
  async getCollections() {
    const bySku = new Map(products.map(item => [item.sku, item]));
    return collections.map(({ slug, title, skus }) => ({
      slug, title,
      items: [...new Set(skus)].flatMap(sku => {
        const product = bySku.get(sku);
        return product ? [summary(product)] : [];
      }),
    })).filter(group => group.items.length > 0);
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
      categories: homeCategories,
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
