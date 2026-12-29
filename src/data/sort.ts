import type { Product } from "./index";

export function byPrice(a: Product, b: Product, direction: number) {
  if (a.priceKopecks === null) return b.priceKopecks === null ? 0 : 1;
  if (b.priceKopecks === null) return -1;
  return direction * (a.priceKopecks - b.priceKopecks);
}
