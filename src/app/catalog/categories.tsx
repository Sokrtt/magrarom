import { useRef, useState } from "react";
import { LayoutGrid, Layers, Search, X } from "lucide-react";

type Option = { name: string; value: string; count: number };

interface Props {
  kind: "categories" | "collections";
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

function normalize(text: string) {
  return text.toLowerCase().replaceAll("ё", "е").trim();
}

export function Categories({ kind, options, value, onChange }: Props) {
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const themes = kind === "collections";
  const title = themes ? "Подборки" : "Все категории";
  const active = options.find(option => option.value === value);
  const results = options.filter(option => normalize(option.name).includes(normalize(query)))
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));

  function choose(next: string) {
    panel.current?.close();
    onChange(next === value ? "" : next);
  }

  return (
    <div className={"chooser " + kind}>
      <button ref={trigger} className="open-chooser" aria-haspopup="dialog" onClick={() => {
        panel.current?.showModal();
        if (window.matchMedia("(pointer: fine)").matches) panel.current?.querySelector("input")?.focus();
      }}>
        {themes ? <Layers size={18} aria-hidden="true" /> : <LayoutGrid size={18} aria-hidden="true" />}
        {title} <span>{options.length}</span>
      </button>
      {value ? (
        <button className="chosen" onClick={() => choose("")} aria-label={"Снять фильтр «" + (active?.name ?? value) + "»"}>
          {active?.name ?? value}<X size={15} aria-hidden="true" />
        </button>
      ) : options.filter(option => option.count > 0).slice(0, themes ? 2 : 5).map(option => (
        <button className="shortcut" key={option.value} onClick={() => choose(option.value)}>{option.name}</button>
      ))}
      <dialog ref={panel} className="choice-panel" aria-labelledby={kind + "-title"}
        onClose={() => {
          setQuery("");
          trigger.current?.focus({ preventScroll: true });
        }} onClick={event => {
          if (event.target === event.currentTarget) panel.current?.close();
        }}>
        <div className="panel-inner">
          <div className="panel-heading">
            <h2 id={kind + "-title"}>{title} <span>{options.length}</span></h2>
            <button aria-label="Закрыть" onClick={() => panel.current?.close()}><X size={22} /></button>
          </div>
          <label className="catalog-search">
            <Search size={20} aria-hidden="true" />
            <input type="search" aria-label={themes ? "Поиск подборки" : "Поиск категории"}
              placeholder={themes ? "Найти подборку" : "Найти категорию"}
              value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.key === "Enter" && results.length === 1) {
                  panel.current?.close();
                  onChange(results[0].value);
                }
              }} />
          </label>
          <div className="panel-options" key={query}>
            {results.map(option => (
              <button key={option.value} aria-pressed={option.value === value} onClick={() => choose(option.value)}>
                {option.name}<span>{option.count}</span>
              </button>
            ))}
            {!results.length && <p role="status">Ничего не найдено. Попробуйте другое название.</p>}
          </div>
          {value && <button className="panel-reset" onClick={() => choose("")}>
            {themes ? "Снять выбор подборки" : "Показать все категории"}
          </button>}
        </div>
      </dialog>
    </div>
  );
}
