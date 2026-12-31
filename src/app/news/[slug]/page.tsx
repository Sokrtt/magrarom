import Link from "next/link";
import { metadataFor, origin } from "@/data/seo";
import { Breadcrumbs, Schema } from "@/components/structured-data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PublicationDate } from "@/components/news-card";
import { links } from "@/components/links";
import { Share } from "@/components/share";
import { site } from "@/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await site.getNews()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const article = await site.getPublication((await params).slug);
  if (!article) notFound();
  return metadataFor("/news/" + article.slug, article.title, article.description, article.image);
}

const eventDate = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "long", timeStyle: "short", timeZone: "Asia/Omsk",
});

export default async function PublicationPage({ params }: Props) {
  const article = await site.getPublication((await params).slug);
  if (!article) notFound();

  return (
    <article className="story">
      <Breadcrumbs section="news" title={article.title} path={"/news/" + article.slug} />
      <Schema data={{
        "@type": "Article", headline: article.title, description: article.description,
        image: origin + article.image, datePublished: article.date, url: origin + "/news/" + article.slug,
      }} />
      <Link prefetch={false} href={links.news}>Все новости</Link>
      <PublicationDate date={article.date} />
      <h1>{article.title}</h1>
      <div className="image mount relative overflow-hidden">
        <Image unoptimized fill loading="eager" src={article.image} alt={article.imageAlt} className="object-cover" />
      </div>
      {article.event && (
        <p>
          <time dateTime={article.event.start}>{eventDate.format(new Date(article.event.start))}</time>
          {" · "}{article.event.location}
        </p>
      )}
      <p>{article.description}</p>
      {article.blocks.map((block, index) => {
        if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
        if (block.type === "image") return (
          <div key={index} className="image mount relative overflow-hidden">
            <Image unoptimized fill src={block.src} alt={block.alt} className="object-contain" />
          </div>
        );
        return <p key={index}>{block.text}</p>;
      })}
      <div className="story-actions flex flex-wrap items-center justify-between gap-3">
        <Link prefetch={false} className="link" href={links[article.destination]}>
          {article.destination === "menu" ? "Меню кофейни" : "В каталог"}
        </Link>
        <Share />
      </div>
    </article>
  );
}
