"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export function Navigation({ children }: { children: ReactNode }) {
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
