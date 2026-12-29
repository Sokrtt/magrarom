import { destination } from "./links";
import Image from "next/image";
import type { Product } from "@/data";
import { Favorite } from "./favorites";

const formatter = new Intl.NumberFormat("ru-RU", { useGrouping: "always" });

export function price(item: Product) {
  return item.priceKopecks === null ? "По запросу" : formatter.format(item.priceKopecks / 100) + " ₽";
}

export function ProductCard({ item }: { item: Product }) {
  return (
    <div className="product relative grid">
      <a className="plate flex flex-col" href={destination("/catalog/" + item.id, "item-" + item.id)}>
        <span className="mount relative block aspect-square overflow-hidden">
          <Image unoptimized fill src={item.image} alt="" className="object-cover" />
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
