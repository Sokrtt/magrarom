"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Goal = "meshok_header" | "meshok_home" | "meshok_product" | "meshok_footer"
  | "product_view" | "catalog_view" | "menu_view" | "favorite_add"
  | "search" | "route_build" | "phone_click" | "messenger_click";

type Counter = ((id: number, command: string, value: unknown) => void) & {
  a?: unknown[][];
  l?: number;
};

declare global {
  interface Window { ym?: Counter }
}

const id = Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID);
let lastPath: string | undefined;

function enabled() {
  return process.env.NODE_ENV === "production" && Number.isSafeInteger(id) && id > 0
    && window.location.origin === "https://magrarom.ru";
}

export function goal(name: Goal) {
  if (enabled()) window.ym?.(id, "reachGoal", name);
}

function visit(path: string) {
  if (lastPath === path) return;
  if (!lastPath) {
    // Не подключаем второй экземпляр, если на странице уже есть чужой счётчик.
    if (window.ym) return;
    const queue: Counter = (...args) => { (queue.a ??= []).push(args); };
    queue.l = Date.now();
    window.ym = queue;
    queue(id, "init", { defer: true, webvisor: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.append(script);
  }
  lastPath = path;
  window.ym?.(id, "hit", window.location.origin + path);
  if (path === "/catalog") goal("catalog_view");
  if (path.startsWith("/catalog/")) goal("product_view");
  if (path === "/cafe/menu") goal("menu_view");
}

function click(event: MouseEvent) {
  const link = event.target instanceof Element && event.target.closest("a");
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.protocol === "tel:") goal("phone_click");
  else if (["t.me", "wa.me", "api.whatsapp.com", "max.ru"].includes(link.hostname)) goal("messenger_click");
  else if (link.hasAttribute("data-route")) goal("route_build");
  else if (link.hostname === "meshok.net") {
    if (link.closest("header")) goal("meshok_header");
    else if (link.closest("footer")) goal("meshok_footer");
    else if (link.closest("article")) goal("meshok_product");
    else if (location.pathname === "/") goal("meshok_home");
  }
}

function search(event: Event) {
  const input = event.target;
  if (input instanceof HTMLInputElement && input.type === "search" && input.value.trim()) goal("search");
}

export function Analytics() {
  const path = usePathname();
  useEffect(() => {
    if (!enabled() || !path || !document.querySelector("main#main")) return;
    visit(path);
    document.addEventListener("click", click);
    // Нативный change фиксирует завершённый ввод, без текста запроса.
    document.addEventListener("change", search);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("change", search);
    };
  }, [path]);
  return null;
}
