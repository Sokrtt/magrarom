"use client";

import { SectionLink } from "./section-link";
import { goal } from "./analytics";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useCatalogPage } from "@/data/use-catalog-page";
import type { Product } from "@/data";

const favoritesKey = "antikvar-picks";
const Favorites = createContext<{ ready: boolean; saved: number[]; savedPage: ReturnType<typeof useCatalogPage>; toggle: (id: number) => void } | null>(null);

export function useFavorites() {
  const value = useContext(Favorites);
  if (!value) throw new Error("Не найден провайдер избранного");
  return value;
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const savedPage = useCatalogPage("", undefined, saved, saved.length > 0);
  useEffect(() => {
    function restore() {
      try {
        const ids: unknown = JSON.parse(localStorage.getItem(favoritesKey) ?? "[]");
        if (Array.isArray(ids)) setSaved(ids.filter(Number.isInteger));
      } catch {
        // При блокировке хранилища избранное доступно до перезагрузки.
      }
    }
    restore();
    setReady(true);
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  function toggle(id: number) {
    const next = saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id];
    setSaved(next);
    if (!saved.includes(id)) goal("favorite_add");
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      // Список остаётся доступен в памяти.
    }
  }

  return <Favorites.Provider value={{ ready, saved, savedPage, toggle }}>{children}</Favorites.Provider>;
}

export function FavoritesLink() {
  const count = useContext(Favorites)?.saved.length ?? 0;
  return (
    <SectionLink className="saved-link" href="/favorites" title="Избранное" aria-label={"Избранное, сохранено предметов " + count}>
      <Heart />
      {count > 0 && <b aria-hidden="true">{count > 99 ? "99+" : count}</b>}
    </SectionLink>
  );
}

export function Heart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21 3.5 12C-2 5 7 0 12 6 17 0 26 5 20.5 12Z" />
    </svg>
  );
}

export function Favorite({ item, inline = false }: { item: Pick<Product, "id" | "name">; inline?: boolean }) {
  const { saved, toggle } = useFavorites();
  const active = saved.includes(item.id);
  return (
    <button type="button" className={"save grid place-items-center " + (inline ? "detail-save" : "absolute")}
      aria-label={"Избранное · " + item.name}
      title={active ? "Убрать из избранного" : "Добавить в избранное"}
      aria-pressed={active} onClick={() => toggle(item.id)}>
      <Heart />
    </button>
  );
}
