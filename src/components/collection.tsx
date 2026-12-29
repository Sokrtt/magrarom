"use client";

import { ProductCard } from "./products";
import { Heart } from "./favorites";
import { byPrice } from "@/data/sort";
import { ArrowUpDown, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { HomeData } from "@/data";
import { CategoryIcon } from "./category-icon";
import { links } from "./links";
import { Shelf } from "./shelf";

type CollectionProps = Pick<HomeData, "products" | "categories" | "forHome"> & { children: ReactNode };

export function Collection({ products, categories, forHome, children }: CollectionProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");

  const search = query.trim().toLowerCase();
  const matches = products.filter(item =>
    [item.name, item.category, item.sku].some(value => value.toLowerCase().includes(search))
  );
  if (sort !== "new") matches.sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1));


  return (
    <>
      <div className="intro flex items-center justify-between">
        <h1>Антиквариат и винтаж</h1>
        <form className="finder flex items-center" action={links.catalog} role="search">
          <Search size={21} strokeWidth={1.55} className="shrink-0" />
          <input type="search" name="q" aria-label="Поиск по коллекции" placeholder="Найти предмет в коллекции"
            value={query} onChange={event => setQuery(event.target.value)} />
        </form>
      </div>
      <div className="sections grid" role="group" aria-label="Категории">
        <a className="all" href={links.catalog}><CategoryIcon icon="all" />Все предметы</a>
        {categories.map(({ name, icon }) => (
          <a key={name} href={links.catalog + "?category=" + encodeURIComponent(name)}>
            <CategoryIcon icon={icon} />{name}
          </a>
        ))}
        <a className="fav" href={links.catalog + "?favorites=1"}><Heart />Избранное</a>
      </div>
      <Shelf
        title={search ? "Результаты поиска" : "Новые поступления"}
        count={matches.length}
        resetKey={JSON.stringify([query, sort])}
        tools={
          <div className="sort relative">
            <ArrowUpDown size={17} className="pointer-events-none absolute" />
            <select aria-label="Сортировка" value={sort} onChange={event => setSort(event.target.value)}>
              <option value="new">По новизне</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
            </select>
          </div>
        }
      >
        {matches.length ? matches.map(item => <ProductCard key={item.id} item={item} />) : (
          <p className="empty" role="status">Ничего не найдено. Попробуйте другое название.</p>
        )}
      </Shelf>
      {children}
      <Shelf title="Для дома" tools={<a href={links.catalog}>Весь каталог</a>}>
        {forHome.map(id => {
          const item = products.find(product => product.id === id);
          return item && <ProductCard key={id} item={item} />;
        })}
      </Shelf>
    </>
  );
}
