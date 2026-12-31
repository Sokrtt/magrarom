import Link from "next/link";
import { pageMetadata } from "@/data/seo";
import Image from "next/image";
import { links } from "@/components/links";
import { NewsCard } from "@/components/news-card";
import { site } from "@/data";

export const metadata = pageMetadata("/news");

export default async function NewsPage() {
  const [news, invitation] = await Promise.all([site.getNews(), site.getCafeInvitation()]);

  return (
    <>
      <div className="news-index">
        <h1>Новости <em>салона</em></h1>
        <div className="news grid">
          {news.map(article => <NewsCard key={article.slug} article={article} heading="h2" />)}
        </div>
      </div>
      <section className="layout grid items-center overflow-hidden">
        <div className="image relative">
          <Image unoptimized fill src={invitation.image} alt="" className="object-cover" />
        </div>
        <div className="copy">
          <div className="eyebrow">Кофейня</div>
          <h2>За чашкой <em>кофе</em></h2>
          <p>{invitation.description}</p>
          <Link prefetch={false} className="link" href={links.menu}>Посмотреть меню</Link>
        </div>
      </section>
    </>
  );
}
