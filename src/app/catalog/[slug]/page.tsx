import { notFound } from "next/navigation";
import { site } from "@/data";
import { links } from "@/components/links";
import { ProductGrid, price } from "@/components/products";
import { Favorite } from "@/components/favorites";
import { Share } from "@/components/share";
import { Gallery } from "./actions";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const product = await site.getProduct((await params).slug);
  return { title: product ? product.item.name + " · АнтикварЪ" : "Предмет не найден" };
}

export default async function ProductPage({ params }: Props) {
  const result = await site.getProduct((await params).slug);
  if (!result) notFound();
  const { item, related } = result;
  const categoryUrl = "/catalog?category=" + encodeURIComponent(item.category);
  const sold = item.status === "sold";

  return (
    <>
      <div className="crumb">
        <a href="/">Главная</a>　/　<a href="/catalog">Каталог</a>　/　<a href={categoryUrl}>{item.category}</a>
      </div>
      <article className="detail">
        <Gallery images={[item.image, ...(item.otherImages ?? [])]} name={item.name} />
        <div>
          <div className="label">{item.category}</div>
          <h1 className="title">{item.name}</h1>
          <div className="cost">{price(item)}</div>
          <p>{item.description}</p>
          <a className="cta" href={links.contacts}>Как добраться</a>
          <details>
            <summary>Осмотр предмета</summary>
            <p>Артикул {item.sku} · {sold ? "Продано" : item.status === "available" ? "В наличии" : "Наличие уточняйте в салоне"}</p>
            {!sold && <p>Перед визитом уточните, в каком филиале можно осмотреть предмет, его размеры и состояние.</p>}
            <div className="item-actions flex flex-wrap gap-4">
              <Favorite text item={{ id: item.id, name: item.name }} />
              <Share />
              <a href={links.contacts}>Связаться с салоном</a>
              {!sold && item.meshokUrl && <a href={item.meshokUrl} target="_blank" rel="noopener">Лот на Мешке</a>}
            </div>
          </details>
        </div>
      </article>
      <section className="related">
        <div className="tools flex items-center">
          <h2>Ещё в коллекции</h2>
          <a href="/catalog">Весь каталог</a>
        </div>
        <ProductGrid items={related} />
      </section>
    </>
  );
}
