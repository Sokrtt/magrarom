"use client";

import Link, { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";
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
    <Link {...props}>
      {children}
      <TransitionStatus />
    </Link>
  );
}
