"use client";

import Link from "next/link";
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
  const available = favorites ? products.filter(item => savedIds.has(item.id)) : products;
  const candidates = available.filter(item => {
    if (min || max) {
      if (item.priceKopecks === null) return false;
      if (min && item.priceKopecks < Number(min) * 100) return false;
      if (max && item.priceKopecks > Number(max) * 100) return false;
    }
    return matches(item);
  });
  function resetFilters() {
    setShowPrice(false);
    update({ category: "", collection: "", q: "", minPrice: "", maxPrice: "" });
  }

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
      <div className="catalog-body">
        <Categories categories={categoryOptions} collections={collectionOptions} category={category}
          collection={collection ?? ""} total={available.length} filtered={Boolean(category || collection || search || min || max)} onChange={selection => {
            if (selection === "all") resetFilters();
            else update(selection);
            const top = document.querySelector(".catalog-body")?.getBoundingClientRect().top;
            if (top !== undefined && top < 0) window.scrollBy(0, top - 12);
          }} />
        <div className="catalog-list">
          {(category || collection || search || min || max) && (
            <div className="current-selection">
              {category && <button onClick={() => update({ category: "" })} aria-label={"Убрать категорию " + category}>
                {category}<X size={16} aria-hidden="true" />
              </button>}
              {collection && <button onClick={() => update({ collection: "" })} aria-label={"Убрать подборку " + (group?.title ?? "")}>
                {group?.title ?? "Подборка недоступна"}<X size={16} aria-hidden="true" />
              </button>}
              <button className="clear-filters" onClick={resetFilters}>Сбросить всё</button>
            </div>
          )}
          <div className="filters">
            <span id="count" aria-live="polite">Найдено: {items.length}</span>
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
                <Link prefetch={false} href="/catalog" className="underline">Весь каталог</Link>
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
        </div>
      </div>
    </>
  );
}
