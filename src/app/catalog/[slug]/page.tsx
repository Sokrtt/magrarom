import Link from "next/link";
import { metadataFor, origin } from "@/data/seo";
import { Breadcrumbs, Schema } from "@/components/structured-data";
import { notFound } from "next/navigation";
import { site } from "@/data";
import { links } from "@/components/links";
import { ProductGrid, price } from "@/components/products";
import { Favorite } from "@/components/favorites";
import { Share } from "@/components/share";
import { Gallery } from "./actions";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await site.getCatalog()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const product = await site.getProduct((await params).slug);
  if (!product) notFound();
  const { item } = product;
  return metadataFor("/catalog/" + item.slug, item.sku.startsWith("WP-") ? item.name : item.name + " " + item.sku, item.description, item.image);
}

export default async function ProductPage({ params }: Props) {
  const result = await site.getProduct((await params).slug);
  if (!result) notFound();
  const { item, related } = result;
  const path = "/catalog/" + item.slug;
  const categoryUrl = "/catalog?category=" + encodeURIComponent(item.category);
  const groups = (await site.getCollections()).filter(group => group.items.some(product => product.id === item.id));
  const sold = item.status === "sold";

  return (
    <>
      <Breadcrumbs section="catalog" title={item.name} path={path} />
      <Schema data={{
        "@type": "Product", name: item.name, sku: item.sku.startsWith("WP-") ? undefined : item.sku, description: item.description,
        image: [item.image, ...(item.otherImages ?? [])].map(src => origin + src), category: item.category, url: origin + path,
        offers: item.priceKopecks === null || sold ? undefined : {
          "@type": "Offer", price: item.priceKopecks / 100, priceCurrency: "RUB", url: origin + path,
        },
      }} />
      <nav className="crumb" aria-label="Хлебные крошки">
        <Link prefetch={false} href="/">Главная</Link>　/　<Link prefetch={false} href="/catalog">Каталог</Link>　/　<Link prefetch={false} href={categoryUrl}>{item.category}</Link>
      </nav>
      <article className="detail">
        <Gallery images={[item.image, ...(item.otherImages ?? [])]} name={item.name} />
        <div>
          <Link prefetch={false} className="label product-category" href={categoryUrl}>{item.category}</Link>
          <h1 className="title">{item.name}</h1>
          <div className="cost">{price(item)}</div>
          <p>{item.description}</p>
          <Link prefetch={false} className="cta" href={links.contacts}>Как добраться</Link>
          {groups.length > 0 && (
            <nav className="themes" aria-label="Подборки с этим предметом">
              <span>В подборках</span>
              {groups.map(group => <Link prefetch={false} key={group.slug} href={"/catalog?collection=" + group.slug}>{group.title}</Link>)}
            </nav>
          )}
          <details>
            <summary>Осмотр предмета</summary>
            <p>{!item.sku.startsWith("WP-") && "Артикул " + item.sku + " · "}{sold ? "Продано" : item.status === "available" ? "В наличии" : "Наличие уточняйте в салоне"}</p>
            {!sold && <p>Перед визитом уточните, в каком филиале можно осмотреть предмет, его размеры и состояние.</p>}
            <div className="item-actions flex flex-wrap gap-4">
              <Favorite text item={{ id: item.id, name: item.name }} />
              <Share />
              <Link prefetch={false} href={links.contacts}>Связаться с салоном</Link>
              {!sold && item.meshokUrl && <a href={item.meshokUrl} target="_blank" rel="noopener">Лот на Мешке</a>}
            </div>
          </details>
        </div>
      </article>
      <section className="related">
        <div className="tools flex items-center">
          <h2>Ещё в коллекции</h2>
          <Link prefetch={false} href="/catalog">Весь каталог</Link>
        </div>
        <ProductGrid items={related} />
      </section>
    </>
  );
}
