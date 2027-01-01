import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Check, ChevronDown, LayoutGrid, Search, X } from "lucide-react";

type Option = { name: string; value: string; count: number };
type Filters = { category?: string; collection?: string };
type Selection = "all" | Filters;
const topicLimit = 3;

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
  const directoryId = useId();
  const [collapsed, setCollapsed] = useState({ collection: false, category: false });
  const [query, setQuery] = useState("");
  const [searchCollapsed, setSearchCollapsed] = useState({ collection: false, category: false });
  const searching = Boolean(query.trim());
  const focusTopic = useRef<string | undefined>(undefined);
  const [expanded, setExpanded] = useState(false);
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
    const id = directoryId + "-" + field;
    const open = !(searching ? searchCollapsed : collapsed)[field];
    const toggle = searching ? setSearchCollapsed : setCollapsed;
    const collapsible = field === "collection" && !searching && options.length > topicLimit;
    const visible = collapsible && !expanded ? options.slice(0, topicLimit) : options;
    if (visible !== options) {
      const active = options.find(option => option.value === selected);
      if (active && !visible.includes(active)) visible[topicLimit - 1] = active;
    }
    return (
      <section>
        <h2>
          <button type="button" aria-expanded={open} aria-controls={id}
            onClick={() => toggle(previous => ({ ...previous, [field]: !previous[field] }))}>
            {title}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
        </h2>
        <div id={id} hidden={!open}>
          {showFavorites && (
            <Link href="/favorites" prefetch={false} aria-current={favorites ? "page" : undefined}
              className="directory-favorites" onNavigate={onNavigate}>
              Избранное <span>{savedCount}</span>
            </Link>
          )}
          {visible.map(option => {
            const active = selected === option.value;
            return (
              <button key={option.value} aria-pressed={active} disabled={!option.count && !active}
                ref={button => {
                  if (button && field === "collection" && focusTopic.current === option.value) {
                    focusTopic.current = undefined;
                    button.focus();
                  }
                }}
                onClick={() => choose({ [field]: active ? "" : option.value })}>
                {option.name}
                {active ? <Check size={18} aria-hidden="true" /> : <span>{option.count}</span>}
              </button>
            );
          })}
          {collapsible && (
            <button className="toggle-topics" aria-expanded={expanded} onClick={event => {
              if (!expanded && event.detail === 0) {
                focusTopic.current = options.find(option => option.count && !visible.includes(option))?.value;
              }
              setExpanded(!expanded);
            }}>
              {expanded ? "Показать меньше" : "Все подборки (" + options.length + ")"}
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <div className="directory">
      {categories.length + collections.length > 12 && (
        <label className="catalog-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label="Поиск категории или темы" placeholder="Категория или тема"
            value={query} onChange={event => {
              setQuery(event.target.value);
              setSearchCollapsed({ collection: false, category: false });
            }}
            onKeyDown={event => {
              if (event.key !== "Enter" || names.length + topics.length !== 1) return;
              if (!searchCollapsed.category && names[0]?.count) choose({ category: names[0].value });
              if (!searchCollapsed.collection && topics[0]?.count) choose({ collection: topics[0].value });
            }} />
        </label>
      )}
      <div className="directory-list">
        <button aria-pressed={!filtered && !favorites} onClick={() => choose("all")}>
          Все предметы <span>{total}</span>
        </button>
        {section("Подборки по темам", topics, "collection", collection)}
        {section("Категории", names, "category", category)}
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
