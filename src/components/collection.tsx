"use client";

import Form from "next/form";
import Link from "next/link";
import { IntentLink, SectionLink } from "./section-link";
import { Dropdown } from "@/components/dropdown";

import { ProductCard } from "./products";
import { Heart } from "./favorites";
import { useCatalogPage } from "@/data/use-catalog-page";
import { byPrice } from "@/data/sort";
import { ArrowUpDown, Search } from "lucide-react";
import { useState } from "react";
import type { HomeData } from "@/data";
import { CategoryIcon } from "./category-icon";
import { links } from "./links";
import { Shelf } from "./shelf";

type CollectionProps = Pick<HomeData, "products" | "categories">;

export function Collection({ products, categories }: CollectionProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");

  const search = query.trim().toLowerCase();
  const params = new URLSearchParams({ q: search });
  if (sort !== "new") params.set("sort", sort);
  const result = useCatalogPage(params.toString(), undefined, undefined, Boolean(search));
  const matches = search ? result.page?.items ?? [] : [...products];
  if (!search && sort !== "new") matches.sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1));

  return (
    <>
      <div className="intro flex items-center justify-between">
        <h1>Антиквариат и винтаж</h1>
        <Form className="finder flex items-center" action={links.catalog} role="search">
          <Search size={21} strokeWidth={1.55} className="shrink-0" />
          <input type="search" name="q" aria-label="Поиск по коллекции" placeholder="Найти предмет в коллекции"
            value={query} onChange={event => setQuery(event.target.value)} />
        </Form>
      </div>
      <div className="sections grid" role="group" aria-label="Категории">
        <SectionLink className="all" href={links.catalog}><CategoryIcon icon="all" />Все предметы</SectionLink>
        {categories.map(({ name, icon }) => (
          <IntentLink key={name} href={links.catalog + "?category=" + encodeURIComponent(name)}>
            <CategoryIcon icon={icon} />{name}
          </IntentLink>
        ))}
        <SectionLink className="fav" href="/favorites"><Heart />Избранное</SectionLink>
      </div>
      <Shelf
        title={search ? "Результаты поиска" : "Новые поступления"}
        count={search ? result.page?.found : matches.length}
        resetKey={JSON.stringify([query, sort])}
        tools={
          <div className="sort">
            <Dropdown label="Сортировка" value={sort} onChange={setSort} icon={<ArrowUpDown size={17} />}
              options={[["new", "По новизне"], ["asc", "Сначала дешевле"], ["desc", "Сначала дороже"]]} />
          </div>
        }
      >
        {search && result.failed ? (
          <button onClick={result.retry}>Повторить поиск</button>
        ) : search && !result.page ? (
          <p role="status">Ищем товары…</p>
        ) : matches.length ? matches.map((item, index) => <ProductCard key={item.id} item={item} first={index === 0} />) : (
          <p className="empty" role="status">Ничего не найдено. Попробуйте другое название.</p>
        )}
        {result.page && result.page.found > matches.length && (
          <Link prefetch={false} href={links.catalog + "?" + params} className="self-center underline">Все результаты</Link>
        )}
      </Shelf>
    </>
  );
}
