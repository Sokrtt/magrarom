import type { Product } from "./index";
import { productSearch } from "./search";
import { byPrice } from "./sort";

export const pageSize = 16;
export const arrivalsLimit = 20;
const keys = ["q", "category", "collection", "minPrice", "maxPrice", "sort", "page"] as const;

export function catalogQuery(params: Pick<URLSearchParams, "get">) {
  const normalized = new URLSearchParams();
  for (const key of keys) {
    const value = params.get(key);
    if (value) normalized.set(key, value);
  }
  return normalized.toString();
}

type Option = { name: string; value: string; count: number };
export interface CatalogPage {
  query: string;
  items: Product[];
  total: number;
  found: number;
  page: number;
  categories: Option[];
  collections: Option[];
  savedCategories: Option[];
}

type Topic = { title: string; slug: string; skus: string[] };

// Индексы создаются один раз для локального источника. В Warehouse эту работу выполнит API.
export function createCatalog(products: Product[], topics: Topic[]) {
  const bySku = new Map(products.map(item => [item.sku, item]));
  const byId = new Map(products.map((item, index) => [item.id, index]));
  const categories = [...new Set(products.map(item => item.category))].sort((a, b) => a.localeCompare(b, "ru"));
  const groups = topics.map(({ title, slug, skus }) => ({
    name: title, value: slug, members: new Set(skus.map(sku => bySku.get(sku)).filter(item => item !== undefined)),
  })).filter(group => group.members.size);

  function counts(items: Product[]) {
    const result = new Map<string, number>();
    for (const item of items) result.set(item.category, (result.get(item.category) ?? 0) + 1);
    return categories.map(name => ({ name, value: name, count: result.get(name) ?? 0 }));
  }

  const directory = {
    categories: counts(products),
    collections: groups.map(({ name, value, members }) => ({ name, value, count: members.size })),
  };

  function select(query: string, saved?: number[]): CatalogPage {
    const params = new URLSearchParams(query);
    const collection = params.get("collection");
    const members = groups.find(group => group.value === collection)?.members;
    const available = saved ? [...new Set(saved)].flatMap(id => {
      const index = byId.get(id);
      return index === undefined ? [] : [index];
    }).sort((a, b) => a - b).map(index => products[index]) : products;
    const savedCategories = saved ? counts(available).filter(option => option.count) : [];
    const requested = params.get("category");
    const category = saved && !savedCategories.some(option => option.name === requested) ? null : requested;
    const min = params.get("minPrice");
    const max = params.get("maxPrice");
    const search = params.get("q");
    const matches = productSearch(search ?? "");
    const candidates = search || min || max ? available.filter(item => {
      if ((min || max) && item.priceKopecks === null) return false;
      if (min && Number(item.priceKopecks) < Number(min) * 100) return false;
      if (max && Number(item.priceKopecks) > Number(max) * 100) return false;
      return !search || matches(item);
    }) : available;
    const grouped = collection ? candidates.filter(item => members?.has(item)) : candidates;
    const filtered = category ? grouped.filter(item => item.category === category) : grouped;
    const sort = params.get("sort");
    const ordered = sort === "asc" || sort === "desc"
      ? [...filtered].sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1))
      : sort === "old" ? [...filtered].reverse() : filtered;
    const page = Math.max(1, Math.min(Math.ceil(ordered.length / pageSize), Number.parseInt(params.get("page") ?? "", 10) || 1));
    const result = {
      query, items: ordered.slice((page - 1) * pageSize, page * pageSize),
      total: products.length, found: ordered.length, page, savedCategories,
    };
    if (saved || !(category || collection || search || min || max)) return { ...result, ...directory };

    // Счётчик каждого раздела учитывает фильтры другого раздела.
    const eligible = new Set(category ? candidates.filter(item => item.category === category) : candidates);
    return {
      ...result, categories: counts(grouped),
      collections: groups.map(({ name, value, members }) => {
        let count = 0;
        for (const item of members) if (eligible.has(item)) count++;
        return { name, value, count };
      }),
    };
  }
  return select;
}
