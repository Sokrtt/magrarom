"use client";

import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { links } from "./links";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Navigation({ children }: { children: ReactNode }) {
  const router = useRouter();
  // Греем только общий каталог, в том числе при закрытом мобильном меню.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    let cancelled = false;
    function warmCatalog() {
      if (cancelled || document.visibilityState !== "visible" || location.pathname === links.catalog) return;
      router.prefetch(links.catalog, { kind: "full", onInvalidate: warmCatalog });
    }
    warmCatalog();
    document.addEventListener("visibilitychange", warmCatalog);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", warmCatalog);
    };
  }, [router]);

  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="navigation"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button ref={toggle} aria-label="Меню" aria-expanded={open} aria-controls="navigation"
        onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="navigation" aria-label="Основное меню" onClick={() => setOpen(false)}>
        {children}
      </nav>
    </div>
  );
}
