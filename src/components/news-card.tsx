import Link from "next/link";
import Image from "next/image";
import type { NewsSummary } from "@/data/news";
import { links } from "./links";

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

export function PublicationDate({ date }: { date: string }) {
  return (
    <time className="label" dateTime={date}>
      {dateFormat.format(new Date(date)).replace(/\sг\.$/, "")}
    </time>
  );
}

export function NewsCard({ article, heading: Heading }: { article: NewsSummary; heading: "h2" | "h3" }) {
  return (
    <Link prefetch={false} href={links.news + "/" + article.slug}>
      <span className="image mount relative block overflow-hidden">
        <Image fill unoptimized src={article.image} alt="" className="object-cover" />
      </span>
      <PublicationDate date={article.date} />
      <Heading>{article.title}</Heading>
    </Link>
  );
}
