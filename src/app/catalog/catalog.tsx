"use client";

import { Dropdown } from "@/components/dropdown";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { Categories } from "./categories";
import { productSearch } from "@/data/search";
import type { Category, Product } from "@/data";
import { byPrice } from "@/data/sort";
import { useFavorites } from "@/components/favorites";
import { ProductGrid } from "@/components/products";

const pageSize = 16;

interface CatalogProps {
  savedOnly?: boolean;
  products: Product[];
  categories: Category[];
  collections: { slug: string; title: string; ids: number[] }[];
}

export function Catalog({ products, categories, collections, savedOnly = false }: CatalogProps) {
  const params = useSearchParams();
  const { saved } = useFavorites();
  const [showPrice, setShowPrice] = useState(false);
  const collection = params.get("collection");
  const group = collections.find(entry => entry.slug === collection);
  const members = new Set(group?.ids);
  const favorites = savedOnly || params.get("favorites") === "1";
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
    const url = location.pathname + (next.size ? "?" + next : "");
    if (changes.page) {
      history.pushState(null, "", url);
      window.scrollTo(0, 0);
    } else {
      history.replaceState(null, "", url);
    }
  }

  const savedIds = new Set(saved);
  const candidates = products.filter(item => {
    if (favorites && !savedIds.has(item.id)) return false;
    if (min || max) {
      if (item.priceKopecks === null) return false;
      if (min && item.priceKopecks < Number(min) * 100) return false;
      if (max && item.priceKopecks > Number(max) * 100) return false;
    }
    return matches(item);
  });
  const counts = new Map<string, number>();
  const eligible = new Set<number>();
  const items = candidates.filter(item => {
    const inGroup = !collection || members.has(item.id);
    const inCategory = !category || category === item.category;
    if (inGroup) counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    if (inCategory) eligible.add(item.id);
    return inGroup && inCategory;
  });
  const categoryOptions = categories.map(({ name }) => ({ name, value: name, count: counts.get(name) ?? 0 }));
  const collectionOptions = collections.map(({ title, slug, ids }) => ({
    name: title, value: slug, count: ids.filter(id => eligible.has(id)).length,
  }));
  if (sort === "asc" || sort === "desc") items.sort((a, b) => byPrice(a, b, sort === "asc" ? 1 : -1));
  if (sort === "old") items.reverse();
  const pages = Math.ceil(items.length / pageSize);
  const page = Math.max(1, Math.min(pages, Number.parseInt(params.get("page") || "1", 10) || 1));

  return (
    <>
      <div className="catalog-intro">
        <h1 className="title">{favorites ? "Избранное" : <>Коллекция <em>салона</em></>}</h1>
        <label className="catalog-search">
          <Search size={20} aria-hidden="true" />
          <input type="search" aria-label="Поиск по названию, категории или артикулу"
            placeholder="Название или артикул"
            value={search} onChange={event => update({ q: event.target.value })} />
        </label>
      </div>
      <div className="catalog-browse">
        <Categories kind="categories" options={categoryOptions} value={category} onChange={name => update({ category: name })} />
        {collections.length > 0 && (
          <Categories kind="collections" options={collectionOptions} value={collection ?? ""} onChange={slug => update({ collection: slug })} />
        )}
      </div>
      <div className="filters">
        <span id="count" aria-live="polite">Найдено: {items.length}</span>
        {(collection || category || search || min || max) && (
          <button className="clear-filters" onClick={() => {
            setShowPrice(false);
            update({ category: "", collection: "", q: "", minPrice: "", maxPrice: "" });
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
            <p>{collection && !group ? "Подборка недоступна." : favorites && !saved.length ? "Нажимайте на сердечко на фотографии, чтобы сохранить предмет здесь." : "Ничего не найдено. Измените запрос или фильтры."}</p>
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
