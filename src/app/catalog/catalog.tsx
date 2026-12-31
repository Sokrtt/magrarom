"use client";

import { Dropdown } from "@/components/dropdown";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heart, Search, X } from "lucide-react";
import { Categories } from "./categories";
import { productSearch } from "@/data/search";
import type { Category, Product } from "@/data";
import { byPrice } from "@/data/sort";
import { useFavorites } from "@/components/favorites";
import { ProductGrid } from "@/components/products";

const pageSize = 16;

interface CatalogProps {
  products: Product[];
  categories: Category[];
  collections: { slug: string; title: string; ids: number[] }[];
}

export function Catalog({ products, categories, collections }: CatalogProps) {
  const params = useSearchParams();
  const { saved } = useFavorites();
  const [showPrice, setShowPrice] = useState(false);
  const collection = params.get("collection");
  const group = collections.find(entry => entry.slug === collection);
  const members = new Set(group?.ids);
  const favorites = params.get("favorites") === "1";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") || "new";
  const search = params.get("q") ?? "";
  const matches = productSearch(search);
  const min = params.get("minPrice") ?? "";
  const max = params.get("maxPrice") ?? "";

  const priceOpen = Boolean(showPrice || min || max);

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(location.search);
    if (!changes.page) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const url = next.size ? "/catalog?" + next : "/catalog";
    if (changes.page) {
      history.pushState(null, "", url);
      window.scrollTo(0, 0);
    } else {
      history.replaceState(null, "", url);
    }
  }

  const items = products.filter(item => {
    if (collection && !members.has(item.id)) return false;
    if (favorites && !saved.includes(item.id)) return false;
    if (category && category !== item.category) return false;
    if (min || max) {
      if (item.priceKopecks === null) return false;
      if (min && item.priceKopecks < Number(min) * 100) return false;
      if (max && item.priceKopecks > Number(max) * 100) return false;
    }
    return matches(item);
  });
  if (sort === "asc" || sort === "desc") items.sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1));
  if (sort === "old") items.reverse();
  const pages = Math.ceil(items.length / pageSize);
  const page = Math.max(1, Math.min(pages, Number.parseInt(params.get("page") || "1", 10) || 1));

  return (
    <>
      <div className="catalog-intro">
        <h1 className="title">Коллекция <em>салона</em></h1>
        <label className="catalog-search">
          <Search size={20} aria-hidden="true" />
          <input type="search" aria-label="Поиск по названию, категории или артикулу"
            placeholder="Название или артикул"
            value={search} onChange={event => update({ q: event.target.value })} />
        </label>
        <button className="catalog-favorites" aria-pressed={favorites} aria-label="Избранное"
          onClick={() => update({ favorites: favorites ? "" : "1" })}>
          <Heart size={20} fill={favorites ? "currentColor" : "none"} aria-hidden="true" />
          <span>Избранное</span>
        </button>
      </div>
      <Categories categories={categories} value={category} onChange={name => update({ category: name })} />
      {collections.length > 0 && (
        <div className="catalog-themes" role="group" aria-label="Подборки">
          <span>Подборки</span>
          {collections.map(({ slug, title }) => (
            <button key={slug} aria-pressed={collection === slug}
              onClick={() => update({ collection: collection === slug ? "" : slug })}>
              {title}{collection === slug && <X size={15} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
      <div className="filters">
        <span id="count" aria-live="polite">Найдено: {items.length}</span>
        {(collection || category || favorites || search || min || max) && (
          <button className="clear-filters" onClick={() => {
            setShowPrice(false);
            update({ category: "", collection: "", favorites: "", q: "", minPrice: "", maxPrice: "" });
          }}>Сбросить всё</button>
        )}
        <button className="price-toggle" aria-expanded={priceOpen}
          onClick={() => {
            if (priceOpen) {
              setShowPrice(false);
              update({ minPrice: "", maxPrice: "" });
            } else setShowPrice(true);
          }}>Цена{priceOpen && <X size={15} aria-hidden="true" />}</button>
        <Dropdown label="Сортировка" value={sort}
          options={[
            ["new", "По поступлению"], ["old", "Сначала старые"],
            ["asc", "Сначала дешевле"], ["desc", "Сначала дороже"],
          ]}
          onChange={value => update({ sort: value === "new" ? "" : value })} />
        {priceOpen && (
          <div className="bounds">
            <input aria-label="Цена от" type="number" min="0" placeholder="Цена от, ₽" value={min}
              onChange={event => update({ minPrice: event.target.value })} />
            <input aria-label="Цена до" type="number" min="0" placeholder="Цена до, ₽" value={max}
              onChange={event => update({ maxPrice: event.target.value })} />
            <button onClick={() => { setShowPrice(false); update({ minPrice: "", maxPrice: "" }); }}>Сбросить цену</button>
          </div>
        )}
      </div>
      <div className="catalog-results">
        {items.length ? (
          <ProductGrid items={items.slice((page - 1) * pageSize, page * pageSize)} />
        ) : (
          <div role="status" className="py-6">
            <p>{collection && !group ? "Подборка недоступна." : favorites && !saved.length ? "В избранном пока нет предметов." : "Ничего не найдено. Измените запрос или фильтры."}</p>
            <a href="/catalog" className="underline">Весь каталог</a>
          </div>
        )}
        {pages > 1 && (
          <nav aria-label="Страницы каталога" className="flex flex-wrap justify-center gap-4 py-6">
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} aria-current={page === i + 1 ? "page" : undefined}
                onClick={() => update({ page: String(i + 1) })}>{i + 1}</button>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
