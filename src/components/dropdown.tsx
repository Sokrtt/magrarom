"use client";

import { Check, ChevronDown } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import "./dropdown.css";

type Props = {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
  icon?: ReactNode;
};

export function Dropdown({ label, value, options, onChange, icon }: Props) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const selected = Math.max(0, options.findIndex(([key]) => key === value));
  const title = options[selected][1];

  useLayoutEffect(() => {
    const trigger = button.current;
    const menu = list.current;
    if (!trigger || !menu || !open) return;
    const position = () => {
      const rect = trigger.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 18;
      const above = rect.top - 18;
      const flip = below < Math.min(menu.scrollHeight + 2, 480) && above > below;
      const width = Math.min(Math.max(rect.width, 212), window.innerWidth - 24);
      Object.assign(menu.style, {
        width: width + "px",
        maxHeight: Math.min(480, flip ? above : below) + "px",
        left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)) + "px",
        top: flip ? "auto" : rect.bottom + 6 + "px",
        bottom: flip ? window.innerHeight - rect.top + 6 + "px" : "auto",
      });
    };
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && (menu.contains(event.target) || trigger.contains(event.target))) return;
      setActive(null);
    };
    position();
    document.addEventListener("pointerdown", dismiss, true);
    document.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", position);
    return () => {
      document.removeEventListener("pointerdown", dismiss, true);
      document.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", position);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (active !== null) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function choose(index: number) {
    setActive(null);
    onChange(options[index][0]);
    button.current?.focus({ preventScroll: true });
  }

  return (
    <div className="dropdown">
      <button ref={button} type="button" role="combobox" aria-label={label}
        aria-controls={id} aria-expanded={open} aria-activedescendant={open ? id + "-" + active : undefined}
        title={label + " · " + title} className="dropdown-trigger"
        onClick={event => {
          event.currentTarget.focus({ preventScroll: true });
          setActive(open ? null : selected);
        }}
        onBlur={() => setActive(null)}
        onKeyDown={event => {
          const key = event.key;
          if (key === "Tab") return;
          event.stopPropagation();
          if (key === "Escape" && open) setActive(null);
          else if (key === "Enter" || key === " ") {
            if (open) choose(active);
            else setActive(selected);
          } else if (key === "ArrowDown" || key === "ArrowUp") {
            setActive(open ? Math.max(0, Math.min(options.length - 1, active + (key === "ArrowDown" ? 1 : -1))) : selected);
          } else if (key === "Home") setActive(0);
          else if (key === "End") setActive(options.length - 1);
          else if (key.length === 1 && !event.ctrlKey && !event.metaKey) {
            const match = options.findIndex(([, text]) => text.toLowerCase().startsWith(key.toLowerCase()));
            if (match >= 0) setActive(match);
          } else return;
          event.preventDefault();
        }}>
        {icon}
        <span>{title}</span>
        <ChevronDown className="caret" size={16} />
      </button>
      <ul ref={list} id={id} className="dropdown-list" role="listbox" aria-label={label}
        hidden={!open} onMouseDown={event => event.preventDefault()}>
        {options.map(([key, text], index) => (
          <li key={key} id={id + "-" + index} role="option" aria-selected={selected === index}
            data-active={active === index} onClick={() => choose(index)}>
            {text}{selected === index && <Check size={17} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
