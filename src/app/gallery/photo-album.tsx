"use client";

import { Dropdown } from "@/components/dropdown";

import Image from "next/image";
import { Images, ChevronLeft, ChevronRight, Maximize, Minimize, X } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Album } from "@/data/gallery";

import "./gallery.css";

export function PhotoAlbum({ albums, preview }: { albums: Album[]; preview?: "strip" | "branch" }) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [album, setAlbum] = useState(0);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const sequence = albums[album].photos;
  const current = sequence[index];

  function open(group: number, position: number) {
    setAlbum(group);
    setIndex(position);
    setExpanded(false);
    dialog.current?.showModal();
    closeButton.current?.focus({ preventScroll: true });
  }

  function move(direction: number) {
    setIndex(position => (position + direction + sequence.length) % sequence.length);
  }

  function swipe(event: TouchEvent) {
    const origin = start.current;
    start.current = null;
    if (!origin || event.touches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - origin.x;
    const dy = touch.clientY - origin.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  function arrows(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  const gesture = {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchCancel() { start.current = null; },
    onTouchEnd: swipe,
  };

  const controls = sequence.length > 1 && (
    <>
      <button className="photo-prev" aria-label="Предыдущая фотография" onClick={() => move(-1)}>
        <ChevronLeft />
      </button>
      <button className="photo-next" aria-label="Следующая фотография" onClick={() => move(1)}>
        <ChevronRight />
      </button>
    </>
  );

  const sizeLabel = expanded ? "Свернуть" : "На весь экран";
  return (
    <>
      {preview === "branch" ? (
        <div className="branch-carousel" role="group" aria-label={albums[0].title} {...gesture} onKeyDown={arrows}>
          <button className="branch-photo" aria-haspopup="dialog" aria-label={"Увеличить фото · " + current.title}
            onClick={() => open(0, index)}>
            <Image fill unoptimized src={current.src} alt={current.alt} className="object-cover" />
          </button>
          <span className="branch-count" aria-live="polite" aria-atomic="true">{index + 1} / {sequence.length}</span>
          {controls}
        </div>
      ) : preview === "strip" ? (
        <div className="pictures strip">
          {albums[0].photos.slice(0, 4).map((photo, position) => (
            <button key={photo.src} className="relative overflow-hidden" aria-haspopup="dialog"
              aria-label={albums[0].title + " · " + photo.title} onClick={() => open(0, position)}>
              <Image fill unoptimized src={photo.src} alt="" className="object-cover" />
            </button>
          ))}
        </div>
      ) : (
        <div className="album grid">
          {albums.map((group, i) => (
            <button key={group.title} onClick={() => open(i, 0)} aria-haspopup="dialog">
              <span className="image mount relative block overflow-hidden">
                <Image fill unoptimized src={group.photos[0].src} alt="" className="object-cover" />
              </span>
              <span className="album-caption">
                <span className="name">{group.title}</span>
                <span className="album-count"><Images size={17} />{group.photos.length}<span className="sr-only"> фото</span></span>
              </span>
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} className="photo-viewer" aria-labelledby={titleId} data-expanded={expanded}
        onClick={event => {
          if (event.target === event.currentTarget && !expanded) dialog.current?.close();
        }}
        onKeyDown={arrows}
      >
        <div className="photo-panel">
          <div className="photo-toolbar flex items-center">
            <h2 id={titleId} aria-live="polite" aria-atomic="true">
              {current.title}<span className="photo-count">{index + 1} / {sequence.length}</span>
            </h2>
            {albums.length > 1 && (
              <Dropdown label="Выбрать альбом" icon={<Images size={20} />} value={String(album)}
                options={albums.map((group, i) => [String(i), group.title])}
                onChange={value => {
                  setIndex(0);
                  setAlbum(Number(value));
                }} />
            )}
            <button aria-label={sizeLabel} title={sizeLabel} onClick={() => setExpanded(!expanded)}>
              {expanded ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
            <button ref={closeButton} aria-label="Закрыть" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="image relative overflow-hidden" {...gesture}>
            <Image fill unoptimized src={current.src} alt={current.alt} className="object-contain" />
            {controls}
          </div>
        </div>
      </dialog>
    </>
  );
}
