"use client";

import Link from "next/link";
import { Dropdown } from "@/components/dropdown";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search, X } from "lucide-react";
import { Categories } from "./categories";
import { catalogQuery, pageSize, type CatalogPage } from "@/data/catalog";
import { useCatalogPage } from "@/data/use-catalog-page";
import { useFavorites } from "@/components/favorites";
import { ProductGrid } from "@/components/products";

function pageNumbers(page: number, pages: number) {
  if (pages <= 5) return Array.from({ length: pages }, (_, index) => index + 1);
  const start = Math.max(2, Math.min(page - 1, pages - 3));
  const numbers = Array.from({ length: 3 }, (_, index) => start + index);
  return [1, ...numbers, pages];
}

export function Catalog({ initial, savedOnly = false }: { initial: CatalogPage; savedOnly?: boolean }) {
  const params = useSearchParams();
  const router = useRouter();
  const { ready, saved, savedPage } = useFavorites();
  const [showAllSaved, setShowAllSaved] = useState(false);
  const [showPrice, setShowPrice] = useState(false);
  const collection = params.get("collection");
  const favorites = savedOnly || params.get("favorites") === "1";
  const query = catalogQuery(params);
  const showSavedPage = favorites && saved.length > 0 && !query;
  const empty = favorites && !saved.length;
  const request = useCatalogPage(empty ? initial.query : query, initial,
    favorites && !empty ? saved : undefined, !showSavedPage);
  const result = showSavedPage ? savedPage : request;
  const data = result.page ?? result.previous ?? initial;
  const { categories, collections, savedCategories, items, page, total, found } = data;
  const savedCount = favorites ? savedCategories.reduce((sum, option) => sum + option.count, 0) : saved.length;
  const group = collections.find(entry => entry.value === collection);
  const category = params.get("category") ?? "";
  const visibleSaved = showAllSaved ? savedCategories :
    savedCategories.filter(({ name }, index) => index < 4 || name === category);

  useEffect(() => {
    if (favorites && ready && result.page && category && !savedCategories.some(option => option.name === category)) {
      const url = new URL(location.href);
      url.searchParams.delete("category");
      url.searchParams.delete("page");
      history.replaceState(null, "", url);
    }
  }, [category, favorites, ready, result.page, savedCategories]);
  if (favorites && !ready) return <p role="status" className="py-12">Загружаем избранное…</p>;

  const pages = Math.ceil(found / pageSize);
  const sort = params.get("sort") || "new";
  const search = params.get("q") ?? "";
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

  function resetFilters() {
    setShowPrice(false);
    update({ category: "", collection: "", q: "", minPrice: "", maxPrice: "" });
  }

  return (
    <>
      <h1 className="title catalog-heading">{favorites ? "Избранное" : <>Коллекция <em>салона</em></>}</h1>
      <div className="catalog-body">
        <Categories categories={categories} collections={collections}
          category={favorites ? "" : category} collection={favorites ? "" : collection ?? ""}
          favorites={favorites} savedCount={savedCount} total={total}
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
                Все <span>{savedCount}</span>
              </button>
              {visibleSaved.map(({ name, count }) => (
                <button key={name} aria-pressed={name === category}
                  onClick={() => update({ category: category === name ? "" : name })}>
                  {name} <span>{count}</span>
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
              {result.page ? "Найдено: " + found : result.failed ? "Ошибка загрузки" : "Обновляем…"}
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
                {collection && <button onClick={() => update({ collection: "" })} aria-label={"Убрать подборку " + (group?.name ?? "")}>
                  {group?.name ?? "Подборка недоступна"}<X size={16} aria-hidden="true" />
                </button>}
                {(search.trim() || [category, collection, priceLabel].filter(Boolean).length > 1) && (
                  <button className="clear-filters" onClick={resetFilters}>Сбросить всё</button>
                )}
              </>
            )}
          </div>
          <div className="catalog-results" aria-busy={!result.page && !result.failed}>
            {result.failed ? (
              <div role="alert" className="py-6">
                Не удалось загрузить товары. <button className="underline" onClick={result.retry}>Повторить</button>
              </div>
            ) : items.length && (!favorites || result.page) ? (
              <div inert={!result.page} className={result.page ? undefined : "opacity-50"}>
                <ProductGrid items={items} />
              </div>
            ) : !result.page ? (
              <p role="status" className="py-6">Загружаем товары…</p>
            ) : (
              <div role="status" className="py-6">
                <p>{collection && !group ? "Подборка недоступна." : favorites && !savedCount ? "Нажимайте на сердечко на фотографии, чтобы сохранить предмет здесь." : "Ничего не найдено. Измените запрос или фильтры."}</p>
                <Link prefetch href="/catalog" className="underline">Весь каталог</Link>
              </div>
            )}
            {result.page && pages > 1 && (
              <nav aria-label="Страницы каталога" className="flex flex-wrap items-center justify-center py-6">
                {pageNumbers(page, pages).map((number, index, numbers) => (
                  <span key={number}>
                    {number - numbers[index - 1] > 1 && <span aria-hidden="true">…</span>}
                    <button aria-current={page === number ? "page" : undefined} aria-label={"Страница " + number}
                      onClick={() => update({ page: String(number) })}>{number}</button>
                  </span>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
