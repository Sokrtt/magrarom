"use client";

import Link from "next/link";
import { Dropdown } from "@/components/dropdown";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search, X } from "lucide-react";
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
  const router = useRouter();
  const { ready, saved } = useFavorites();
  const [showAllSaved, setShowAllSaved] = useState(false);
  const [showPrice, setShowPrice] = useState(false);
  const collection = params.get("collection");
  const group = collections.find(entry => entry.slug === collection);
  const members = new Set(group?.ids);
  const favorites = savedOnly || params.get("favorites") === "1";
  const requestedCategory = params.get("category") ?? "";
  const savedIds = new Set(saved);
  const savedProducts = products.filter(item => savedIds.has(item.id));
  const savedCounts = new Map<string, number>();
  for (const product of savedProducts) {
    savedCounts.set(product.category, (savedCounts.get(product.category) ?? 0) + 1);
  }
  const category = favorites && ready && !savedCounts.has(requestedCategory) ? "" : requestedCategory;
  const savedCategories = categories.filter(({ name }) => savedCounts.has(name));
  const visibleSaved = showAllSaved ? savedCategories :
    savedCategories.filter(({ name }, index) => index < 4 || name === category);

  useEffect(() => {
    if (category !== requestedCategory) {
      const url = new URL(location.href);
      url.searchParams.delete("category");
      url.searchParams.delete("page");
      history.replaceState(null, "", url);
    }
  }, [category, requestedCategory]);
  if (favorites && !ready) return <p role="status" className="py-12">Загружаем избранное…</p>;

  const sort = params.get("sort") || "new";
  const search = params.get("q") ?? "";
  const matches = productSearch(search);
  const min = params.get("minPrice") ?? "";
  const max = params.get("maxPrice") ?? "";

  const priceLabel = [min && "от " + min, max && "до " + max].filter(Boolean).join(" ");
  const showCount = Boolean(search.trim() || priceLabel);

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

  const available = favorites ? savedProducts : products;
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
  // Из избранного меню ведёт в общий каталог, поэтому его счётчики независимы от локального поиска.
  for (const item of favorites ? products : candidates) {
    if (favorites || !collection || members.has(item.id)) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    if (favorites || !category || category === item.category) eligible.add(item.id);
  }
  const items = candidates.filter(item =>
    (!collection || members.has(item.id)) && (!category || category === item.category)
  );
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
      <h1 className="title catalog-heading">{favorites ? "Избранное" : <>Коллекция <em>салона</em></>}</h1>
      <div className="catalog-body">
        <Categories categories={categoryOptions} collections={collectionOptions}
          category={favorites ? "" : category} collection={favorites ? "" : collection ?? ""}
          favorites={favorites} savedCount={savedProducts.length} total={products.length}
          filtered={Boolean(category || collection || search || min || max)} onChange={selection => {
            if (favorites) {
              const query = selection === "all" ? "" : "?" + new URLSearchParams(selection);
              router.push("/catalog" + query);
              return;
            }
            if (selection === "all") resetFilters();
            else update(selection);
            const top = document.querySelector(".catalog-body")?.getBoundingClientRect().top;
            if (top !== undefined && top < 0) window.scrollBy(0, top - 12);
          }} />
        <div className="catalog-list">
          <div className="filters" role="group" aria-label="Поиск и сортировка">
            <label className="catalog-search">
              <Search size={20} aria-hidden="true" />
              <input type="search" aria-label="Поиск по названию, категории или артикулу"
                placeholder={favorites ? "Поиск в избранном" : "Название или артикул"}
                value={search} onChange={event => update({ q: event.target.value })} />
            </label>
            <button className="price-toggle" aria-expanded={showPrice} aria-controls="price-range"
              onClick={() => setShowPrice(!showPrice)}>
              Цена <ChevronDown size={16} aria-hidden="true" />
            </button>
            <Dropdown label="Сортировка" value={sort}
              options={[
                ["new", "По поступлению"], ["old", "Сначала старые"],
                ["asc", "Сначала дешевле"], ["desc", "Сначала дороже"],
              ]}
              onChange={value => update({ sort: value === "new" ? "" : value })} />
            <div className="bounds" id="price-range" hidden={!showPrice}>
              <input aria-label="Цена от" type="number" min="0" placeholder="Цена от, ₽" value={min}
                onChange={event => update({ minPrice: event.target.value })} />
              <input aria-label="Цена до" type="number" min="0" placeholder="Цена до, ₽" value={max}
                onChange={event => update({ maxPrice: event.target.value })} />
            </div>
          </div>
          {favorites && savedCategories.length > 0 && (
            <div className="saved-categories" role="group" aria-label="Категории в избранном">
              <button aria-pressed={!category} onClick={() => update({ category: "" })}>
                Все <span>{savedProducts.length}</span>
              </button>
              {visibleSaved.map(({ name }) => (
                <button key={name} aria-pressed={name === category}
                  onClick={() => update({ category: category === name ? "" : name })}>
                  {name} <span>{savedCounts.get(name)}</span>
                </button>
              ))}
              {savedCategories.length > 4 && (showAllSaved || visibleSaved.length < savedCategories.length) && (
                <button aria-expanded={showAllSaved} onClick={() => setShowAllSaved(!showAllSaved)}>
                  {showAllSaved ? "Свернуть" : "Ещё " + (savedCategories.length - visibleSaved.length)}
                </button>
              )}
            </div>
          )}
          <div className="current-selection">
            <span id="count" className={showCount ? undefined : "sr-only"} aria-live="polite">
              Найдено: {items.length}
            </span>
            {((!favorites && category) || collection || showCount) && (
              <>
                {showPrice && priceLabel && (
                  <button className="clear-filters" onClick={() => update({ minPrice: "", maxPrice: "" })}>Сбросить цену</button>
                )}
                {!showPrice && priceLabel && (
                  <button aria-label="Убрать ограничение по цене" onClick={() => update({ minPrice: "", maxPrice: "" })}>
                    {priceLabel} ₽ <X size={16} aria-hidden="true" />
                  </button>
                )}
                {!favorites && category && <button onClick={() => update({ category: "" })} aria-label={"Убрать категорию " + category}>
                  {category}<X size={16} aria-hidden="true" />
                </button>}
                {collection && <button onClick={() => update({ collection: "" })} aria-label={"Убрать подборку " + (group?.title ?? "")}>
                  {group?.title ?? "Подборка недоступна"}<X size={16} aria-hidden="true" />
                </button>}
                {(search.trim() || [category, collection, priceLabel].filter(Boolean).length > 1) && (
                  <button className="clear-filters" onClick={resetFilters}>Сбросить всё</button>
                )}
              </>
            )}
          </div>
          <div className="catalog-results">
            {items.length ? (
              <ProductGrid items={items.slice((page - 1) * pageSize, page * pageSize)} />
            ) : (
              <div role="status" className="py-6">
                <p>{collection && !group ? "Подборка недоступна." : favorites && !savedProducts.length ? "Нажимайте на сердечко на фотографии, чтобы сохранить предмет здесь." : "Ничего не найдено. Измените запрос или фильтры."}</p>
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
