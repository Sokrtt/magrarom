import Image from "next/image";
import type { Product } from "@/data";
import { Favorite } from "./favorites";

const formatter = new Intl.NumberFormat("ru-RU", { useGrouping: "always" });

export function price(item: Product) {
  if (item.status === "sold") return "Продано";
  return item.priceKopecks === null ? "По запросу" : formatter.format(item.priceKopecks / 100) + " ₽";
}

export function ProductCard({ item }: { item: Product }) {
  return (
    <div className="product relative grid">
      <a className="plate flex flex-col" href={"/catalog/" + item.slug}>
        <span className="mount relative block aspect-square overflow-hidden">
          <Image unoptimized fill src={item.image} alt="" className={item.category === "Альбомы" ? "object-contain" : "object-cover"} />
        </span>
        <span className="label">{item.category}</span>
        <span className="name">{item.name}</span>
        <span className="price">
          {price(item)}
        </span>
      </a>
      <Favorite item={item} />
    </div>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div id="grid" className="product-grid">
      {items.map(item => <ProductCard key={item.id} item={item} />)}
    </div>
  );
}
