import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Category } from "@/data";

interface Props {
  categories: Category[];
  value: string;
  onChange: (name: string) => void;
}

export function Categories({ categories, value, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const focusAfterToggle = useRef<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(Infinity);
  const names = ["", ...categories.map(({ name }) => name)];

  useLayoutEffect(() => {
    const target = focusAfterToggle.current;
    if (target !== null) {
      const buttons = ref.current?.querySelectorAll<HTMLButtonElement>("button");
      Array.from(buttons ?? []).find(button => button.value === target)?.focus();
      focusAfterToggle.current = null;
    }
  }, [expanded]);

  useEffect(() => {
    const element = ref.current!;
    const observer = new ResizeObserver(() => {
      const columns = Number(getComputedStyle(element).getPropertyValue("--columns"));
      setLimit(columns * 2);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const overflow = names.length > limit;
  const visible = overflow && !expanded ? names.slice(0, limit - 1) : names;
  // При переходе с главной выбранная категория всегда остаётся на виду.
  if (value && !visible.includes(value) && names.includes(value)) visible[visible.length - 1] = value;

  return (
    <div ref={ref} className="catalog-sections" role="group" aria-label="Категории">
      {visible.map(name => (
        <button key={name} value={name} aria-pressed={name === value} onClick={() => onChange(name === value ? "" : name)}>
          {name || "Все категории"}
        </button>
      ))}
      {overflow && (
        <button className="more-categories" aria-expanded={expanded} onClick={event => {
          if (!expanded && event.detail === 0) {
            focusAfterToggle.current = names.find(name => !visible.includes(name)) ?? null;
          }
          setExpanded(!expanded);
        }}>
          {expanded ? "Свернуть" : "Ещё " + (names.length - visible.length)}
        </button>
      )}
    </div>
  );
}
