import type { Product } from "./index";

function normalize(value: string) {
  return value.toLowerCase().replaceAll("ё", "е").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function productSearch(query: string) {
  const words = normalize(query).split(" ");
  const compact = words.join("");
  return (item: Product) => {
    if (!compact) return !query.trim();
    const sku = normalize(item.sku);
    if (sku.replaceAll(" ", "").includes(compact)) return true;
    const text = normalize(item.name + " " + item.category + " " + sku);
    return words.every(word => text.includes(word));
  };
}
