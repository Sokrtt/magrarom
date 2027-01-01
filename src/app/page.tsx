import { SectionLink } from "@/components/section-link";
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
            <h2><SectionLink href={links.cafe}>{cafe.title}</SectionLink></h2>
            <p>{cafe.description}</p>
          </div>
          <SectionLink className="cta" href={links.menu}>Открыть меню</SectionLink>
        </section>
        {selection.items.length > 0 && (
          <Shelf title={selection.title} tools={<SectionLink href={links.catalog}>Весь каталог</SectionLink>}>
            {selection.items.map(item => <ProductCard key={item.id} item={item} />)}
          </Shelf>
        )}
        <Shelf title="Новости салона" news tools={<SectionLink href={links.news}>Все новости</SectionLink>}>
          {news.map(article => <NewsCard key={article.slug} article={article} heading="h3" />)}
        </Shelf>
        <div className="quick grid grid-cols-2">
          <SectionLink href={links.contacts}>Как добраться</SectionLink>
          <a href={settings.market} target="_blank" rel="noopener">Лоты на Мешке</a>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
