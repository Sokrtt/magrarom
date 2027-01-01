"use client";

import { links } from "./links";
import Link, { useLinkStatus } from "next/link";
import { useState, type ComponentProps } from "react";
import { createPortal } from "react-dom";

function TransitionStatus() {
  const { pending } = useLinkStatus();
  // Мобильное меню закрывается сразу после клика, поэтому индикатор находится вне него.
  return pending ? createPortal(
    <div className="transition-status" role="status">
      <span className="sr-only">Загружаем страницу…</span>
    </div>,
    document.body,
  ) : null;
}

export function SectionLink({ children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link prefetch={props.href === links.catalog ? true : undefined} {...props}>
      {children}
      <TransitionStatus />
    </Link>
  );
}

// Карточки и фильтры подготавливаем только при явном интересе к ссылке.
export function IntentLink(props: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false);
  return (
    <SectionLink {...props} prefetch={active}
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
      onTouchStart={() => setActive(true)}
    />
  );
}
