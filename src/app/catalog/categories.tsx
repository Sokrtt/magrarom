import Link from "next/link";
import { useRef, useState } from "react";
import { Check, Heart, LayoutGrid, Search, X } from "lucide-react";

type Option = { name: string; value: string; count: number };
type Filters = { category?: string; collection?: string };
type Selection = "all" | Filters;

interface Props {
  categories: Option[];
  collections: Option[];
  category: string;
  collection: string;
  total: number;
  favorites: boolean;
  savedCount: number;
  filtered: boolean;
  onChange: (selection: Selection) => void;
}

function normalize(text: string) {
  return text.toLowerCase().replaceAll("ё", "е").trim();
}

function Directory({ categories, collections, category, collection, total, favorites, savedCount, filtered, onChange, onNavigate }: Props & { onNavigate?: () => void }) {
  const [query, setQuery] = useState("");
  const matches = (option: Option) => normalize(option.name).includes(normalize(query));
  const names = categories.filter(matches).sort((a, b) => a.name.localeCompare(b.name, "ru"));
  const topics = collections.filter(matches);

  function choose(selection: Selection) {
    setQuery("");
    onChange(selection);
  }

  function section(title: string, options: Option[], field: keyof Filters, selected: string) {
    const showFavorites = field === "category" && "избранное".includes(normalize(query));
    if (!options.length && !showFavorites) return null;
    return (
      <section>
        <h2>{title}</h2>
        {showFavorites && (
          <Link href="/favorites" prefetch={false} aria-current={favorites ? "page" : undefined}
            className="directory-favorites" onNavigate={onNavigate}>
            <Heart size={18} aria-hidden="true" fill={favorites ? "currentColor" : "none"} />
            Избранное <span>{savedCount}</span>
          </Link>
        )}
        {options.map(option => {
          const active = selected === option.value;
          return (
            <button key={option.value} aria-pressed={active} disabled={!option.count && !active}
              onClick={() => choose({ [field]: active ? "" : option.value })}>
              {option.name}
              {active ? <Check size={18} aria-hidden="true" /> : <span>{option.count}</span>}
            </button>
          );
        })}
      </section>
    );
  }

  return (
    <div className="directory">
      {categories.length + collections.length > 12 && (
        <label className="catalog-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label="Поиск категории или темы" placeholder="Категория или тема"
            value={query} onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key !== "Enter" || names.length + topics.length !== 1) return;
              if (names[0]?.count) choose({ category: names[0].value });
              if (topics[0]?.count) choose({ collection: topics[0].value });
            }} />
        </label>
      )}
      <div className="directory-list">
        <button aria-pressed={!filtered && !favorites} onClick={() => choose("all")}>
          Все предметы <span>{total}</span>
        </button>
        {section("Категории", names, "category", category)}
        {section("Подборки по темам", topics, "collection", collection)}
        {!names.length && !topics.length && !"избранное".includes(normalize(query)) && <p role="status">Такого раздела нет. Попробуйте другое название.</p>}
      </div>
    </div>
  );
}

export function Categories(props: Props) {
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <aside className="desktop-directory" aria-label="Разделы каталога">
        <Directory {...props} />
      </aside>
      <button className="open-directory" ref={trigger} aria-haspopup="dialog" onClick={() => panel.current?.showModal()}>
        <LayoutGrid size={20} aria-hidden="true" /> {props.favorites ? "Перейти в каталог" : "Выбрать категорию или тему"}
      </button>
      <dialog ref={panel} className="mobile-directory" aria-label="Категории и подборки"
        onClose={() => trigger.current?.focus({ preventScroll: true })}>
        <div className="directory-top">
          <strong>Разделы каталога</strong>
          <button onClick={() => panel.current?.close()}>Закрыть <X size={18} aria-hidden="true" /></button>
        </div>
        <Directory {...props} onNavigate={() => panel.current?.close()} onChange={selection => {
          panel.current?.close();
          props.onChange(selection);
        }} />
      </dialog>
    </>
  );
}
