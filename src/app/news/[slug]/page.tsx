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
  return { title: article.title + " · АнтикварЪ", description: article.description };
}

const eventDate = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "long", timeStyle: "short", timeZone: "Asia/Omsk",
});

export default async function PublicationPage({ params }: Props) {
  const article = await site.getPublication((await params).slug);
  if (!article) notFound();

  return (
    <article className="story">
      <a href={links.news}>Все новости</a>
      <PublicationDate date={article.date} />
      <h1>{article.title}</h1>
      <div className="image mount relative overflow-hidden">
        <Image unoptimized fill loading="eager" src={article.image} alt="" className="object-cover" />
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
        <a className="link" href={links[article.destination]}>
          {article.destination === "menu" ? "Меню кофейни" : "В каталог"}
        </a>
        <Share />
      </div>
    </article>
  );
}
