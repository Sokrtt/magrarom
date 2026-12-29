import Image from "next/image";
import { site } from "@/data";
import { Header, Footer } from "@/components/site-shell";
import { Collection } from "@/components/collection";
import { Shelf } from "@/components/shelf";
import { destination, links } from "@/components/links";
import "./home.css";

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

export default async function Home() {
  const [settings, { products, categories, forHome, news, cafe }] = await Promise.all([
    site.getSettings(), site.getHome(),
  ]);

  return (
    <>
      <Header settings={settings} />
      <main className="home">
        <Collection products={products} categories={categories} forHome={forHome}>
          <section className="promo">
            <div className="brew relative">
              <Image fill unoptimized src={cafe.image} alt="" className="object-cover" />
            </div>
            <div>
              <h2><a href={links.cafe}>{cafe.title}</a></h2>
              <p>{cafe.description}</p>
            </div>
            <a className="cta" href={links.menu}>Открыть меню</a>
          </section>
        </Collection>
        <Shelf title="Новости салона" news tools={<a href={links.news}>Все новости</a>}>
          {news.map(article => (
            <a key={article.id} href={destination("/news/" + article.id, "story-" + article.id)}>
              <span className="mount relative block overflow-hidden">
                <Image fill unoptimized src={article.image} alt="" className="object-cover" />
              </span>
              <time className="label" dateTime={article.date}>
                {dateFormat.format(new Date(article.date)).replace(/\sг\.$/, "")}
              </time>
              <h3>{article.title}</h3>
            </a>
          ))}
        </Shelf>
        <div className="quick grid grid-cols-2">
          <a href={links.contacts}>Как добраться</a>
          <a href={settings.market} target="_blank" rel="noopener">Лоты на Мешке</a>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
