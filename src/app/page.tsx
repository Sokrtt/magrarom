import Link from "next/link";
import { ProductCard } from "@/components/products";
import { pageMetadata } from "@/data/seo";
import Image from "next/image";
import { site } from "@/data";
import { Header, Footer } from "@/components/site-shell";
import { Collection } from "@/components/collection";
import { Shelf } from "@/components/shelf";
import { NewsCard } from "@/components/news-card";
import { links } from "@/components/links";
import "./home.css";

export const metadata = pageMetadata("/");

export default async function Home() {
  const [settings, { products, categories, selection, news, cafe }] = await Promise.all([
    site.getSettings(), site.getHome(),
  ]);

  return (
    <>
      <Header settings={settings} />
      <main id="main" tabIndex={-1} className="home">
        <Collection products={products} categories={categories} />
        <section className="promo">
          <div className="brew relative">
            <Image fill unoptimized src={cafe.image} alt="" className="object-cover" />
          </div>
          <div>
            <h2><Link prefetch={false} href={links.cafe}>{cafe.title}</Link></h2>
            <p>{cafe.description}</p>
          </div>
          <Link prefetch={false} className="cta" href={links.menu}>Открыть меню</Link>
        </section>
        {selection.items.length > 0 && (
          <Shelf title={selection.title} tools={<Link prefetch={false} href={links.catalog}>Весь каталог</Link>}>
            {selection.items.map(item => <ProductCard key={item.id} item={item} />)}
          </Shelf>
        )}
        <Shelf title="Новости салона" news tools={<Link prefetch={false} href={links.news}>Все новости</Link>}>
          {news.map(article => <NewsCard key={article.slug} article={article} heading="h3" />)}
        </Shelf>
        <div className="quick grid grid-cols-2">
          <Link prefetch={false} href={links.contacts}>Как добраться</Link>
          <a href={settings.market} target="_blank" rel="noopener">Лоты на Мешке</a>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
