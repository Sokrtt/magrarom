"use client";

import { ProductCard } from "./products";
import { Heart, useFavorites } from "./favorites";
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

  const { saved } = useFavorites();
  const [group, setGroup] = useState("Все предметы");
  function choose(name: string) {
    setGroup(name);
    setQuery("");
  }

  const search = query.trim().toLowerCase();
  const matches = products.filter(item =>
    (group === "Все предметы" || (group === "Избранное" ? saved.includes(item.id) : group === item.category)) &&
    [item.name, item.category].some(value => value.toLowerCase().includes(search))
  );
  if (sort !== "new") matches.sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1));


  return (
    <>
      <div className="intro flex items-center justify-between">
        <h1>Антиквариат и винтаж</h1>
        <form className="finder flex items-center" onSubmit={event => event.preventDefault()} role="search">
          <Search size={21} strokeWidth={1.55} className="shrink-0" />
          <input type="search" name="q" aria-label="Поиск по коллекции" placeholder="Найти предмет в коллекции"
            value={query} onChange={event => setQuery(event.target.value)} />
        </form>
      </div>
      <div className="sections grid" role="group" aria-label="Категории">
        <button aria-pressed={group === "Все предметы"} onClick={() => choose("Все предметы")}><CategoryIcon icon="all" />Все предметы</button>
        {categories.map(({ name, icon }) => (
          <button key={name} aria-pressed={group === name} onClick={() => choose(name)}>
            <CategoryIcon icon={icon} />{name}
          </button>
        ))}
        <button className="fav" aria-pressed={group === "Избранное"} onClick={() => choose("Избранное")}><Heart />Избранное</button>
      </div>
      <Shelf
        title={search ? "Результаты поиска" : group === "Все предметы" ? "Новые поступления" : group}
        count={matches.length}
        resetKey={JSON.stringify([group, query, sort])}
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
