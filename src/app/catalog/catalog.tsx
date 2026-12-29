"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/data";
import { byPrice } from "@/data/sort";
import { useFavorites } from "@/components/favorites";
import { ProductGrid } from "@/components/products";

const pageSize = 16;

export function Catalog({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const { saved } = useFavorites();
  const [showPrice, setShowPrice] = useState(false);
  const categories = [...new Set(products.map(product => product.category))];
  const favorites = params.get("favorites") === "1";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") || "new";
  const search = params.get("q")?.trim().toLowerCase() ?? "";
  const min = params.get("minPrice") ?? "";
  const max = params.get("maxPrice") ?? "";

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
    if (favorites && !saved.includes(item.id)) return false;
    if (category && category !== item.category) return false;
    if (min || max) {
      if (item.priceKopecks === null) return false;
      if (min && item.priceKopecks < Number(min) * 100) return false;
      if (max && item.priceKopecks > Number(max) * 100) return false;
    }
    return item.name.toLowerCase().includes(search) || item.sku.toLowerCase().includes(search);
  });
  if (sort === "asc" || sort === "desc") items.sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1));
  if (sort === "old") items.reverse();
  const pages = Math.ceil(items.length / pageSize);
  const page = Math.max(1, Math.min(pages, Number.parseInt(params.get("page") || "1", 10) || 1));

  return (
    <>
      <div className="filters">
        <input type="search" aria-label="Поиск по названию или артикулу" placeholder="Поиск по названию"
          defaultValue={params.get("q") || ""} onChange={event => update({ q: event.target.value })} />
        <span id="count" aria-live="polite">Найдено: {items.length}</span>
        <select aria-label="Категория" value={favorites ? "favorites" : category}
          onChange={event => {
            const value = event.target.value;
            update(value === "favorites" ? { favorites: "1", category: "" } : { category: value, favorites: "" });
          }}>
          <option value="">Все категории</option>
          {categories.map(name => <option key={name}>{name}</option>)}
          <option value="favorites">Избранное</option>
        </select>
        <select aria-label="Сортировка и цена" value={sort}
          onChange={event => {
            const value = event.target.value;
            if (value === "price") setShowPrice(true);
            else update({ sort: value === "new" ? "" : value });
          }}>
          <option value="new">По поступлению</option>
          <option value="old">Сначала старые</option>
          <option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
          <option value="price">Диапазон цен…</option>
        </select>
        {(showPrice || min || max) && (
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
            <p>{favorites && !saved.length ? "В избранном пока нет предметов." : "Ничего не найдено. Измените запрос или фильтры."}</p>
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
