"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import "./shelf.css";

interface ShelfProps {
  title: string;
  count?: number;
  tools: ReactNode;
  children: ReactNode;
  news?: boolean;
  resetKey?: string;
}

export function Shelf({ title, count, tools, children, news, resetKey }: ShelfProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const rail = ref.current!;
    rail.scrollTo({ left: 0, behavior: "instant" });
    function measure() {
      const start = rail.scrollLeft < 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    rail.addEventListener("scroll", measure);
    measure();
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", measure);
    };
  }, [resetKey, count]);

  function move(direction: number) {
    const rail = ref.current!;
    const [first, second] = rail.children;
    if (!second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: direction * step });
  }

  return (
    <section className="shelf" aria-label={title}>
      <div className="results flex items-center">
        <h2 aria-live="polite">
          {title}{count !== undefined && <span className="total">{count}</span>}
        </h2>
        {tools}
        {!(edges.start && edges.end) && (
          <div className="arrows flex">
            <button disabled={edges.start} aria-label="Предыдущие" onClick={() => move(-1)}>
              <ChevronLeft size={19} strokeWidth={1.9} />
            </button>
            <button disabled={edges.end} aria-label="Следующие" onClick={() => move(1)}>
              <ChevronRight size={19} strokeWidth={1.9} />
            </button>
          </div>
        )}
      </div>
      <div className={news ? "news rail" : "rail"} role="group" aria-label={title} tabIndex={0} ref={ref}>
        {children}
      </div>
    </section>
  );
}
