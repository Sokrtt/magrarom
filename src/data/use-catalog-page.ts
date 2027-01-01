"use client";

import { useEffect, useState } from "react";
import type { CatalogPage } from "./catalog";

interface Result {
  key: string;
  page?: CatalogPage;
  error?: boolean;
}

export function useCatalogPage(query: string, initial?: CatalogPage, saved?: number[], enabled = true) {
  const [last, setLast] = useState<Result>();
  const [attempt, retry] = useState(0);
  const local = enabled && initial?.query === query && !saved;
  const key = JSON.stringify([query, saved, attempt]);
  const current = enabled && !local && last?.key === key;
  const failed = current && last.error;
  const page = local ? initial : current ? last.page : undefined;

  useEffect(() => {
    if (!enabled || local || current) return;
    const controller = new AbortController();
    const { signal } = controller;
    const params = new URLSearchParams(query);
    const typing = params.has("q") || params.has("minPrice") || params.has("maxPrice");
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/catalog" + (query ? "?" + query : ""), {
          signal,
          ...(saved ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(saved) } : {}),
        });
        if (!response.ok) throw new Error("Каталог недоступен");
        const result: CatalogPage = await response.json();
        if (!signal.aborted) setLast({ key, page: result });
      } catch {
        if (!signal.aborted) setLast({ key, error: true });
      }
    }, typing ? 220 : 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [enabled, query, key, saved, local, current]);

  return { page, failed, retry: () => retry(value => value + 1), previous: last?.page ?? initial };
}
