import { IntentLink } from "./section-link";
import Image from "next/image";
import type { Product } from "@/data";
import { Favorite } from "./favorites";

const formatter = new Intl.NumberFormat("ru-RU", { useGrouping: "always" });

export function price(item: Product) {
  if (item.status === "sold") return "Продано";
  return item.priceKopecks === null ? "По запросу" : formatter.format(item.priceKopecks / 100) + " ₽";
}

export function ProductCard({ item, first = false }: { item: Product; first?: boolean }) {
  return (
    <div className="product relative flex flex-col">
      <IntentLink className="plate" href={"/catalog/" + item.slug} aria-label={item.name}>
        <span className="mount relative block aspect-square overflow-hidden">
          <Image unoptimized fill src={item.image} alt=""
            loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "auto"}
            className={item.category === "Альбомы" ? "object-contain" : "object-cover"} />
        </span>
      </IntentLink>
      <IntentLink className="label product-category" href={"/catalog?category=" + encodeURIComponent(item.category)}>{item.category}</IntentLink>
      <IntentLink className="flex flex-col grow" href={"/catalog/" + item.slug}>
        <span className="name">{item.name}</span>
        <span className="price">
          {price(item)}
        </span>
      </IntentLink>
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
