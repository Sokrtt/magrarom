"use client";

import Image from "next/image";
import { Images, ChevronLeft, ChevronRight, Maximize, Minimize, X } from "lucide-react";
import { useRef, useState, type TouchEvent } from "react";
import type { GalleryPhoto } from "@/data/gallery";

export function PhotoAlbum({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [album, setAlbum] = useState("");
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const albums = [...new Set(photos.map(photo => photo.album))];
  const sequence = album ? photos.filter(photo => photo.album === album) : photos;
  const current = sequence[index];

  function open(position: number) {
    setAlbum("");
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

  const sizeLabel = expanded ? "Свернуть" : "На весь экран";
  return (
    <>
      <div className="album grid">
        {photos.map((photo, position) => (
          <button key={photo.src} onClick={() => open(position)} aria-haspopup="dialog">
            <span className="image mount relative block overflow-hidden">
              <Image fill unoptimized src={photo.src} alt="" className="object-cover" />
            </span>
            <span className="name">{photo.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="photo-viewer" aria-labelledby="photo-title" data-expanded={expanded}
        onClick={event => {
          if (event.target === event.currentTarget && !expanded) dialog.current?.close();
        }}
        onKeyDown={event => {
          if (event.target instanceof HTMLSelectElement) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="photo-panel">
          <div className="photo-toolbar flex items-center">
            <h2 id="photo-title" aria-live="polite" aria-atomic="true">
              {current.title}<span className="sr-only">, {index + 1} из {sequence.length}</span>
            </h2>
            {albums.length > 1 && (
              <label className="relative" title="Выбрать альбом">
                <Images size={20} />
                <select aria-label="Выбрать альбом" className="absolute inset-0 w-full opacity-0"
                  value={album} onChange={event => {
                    const value = event.target.value;
                    const next = value ? photos.filter(photo => photo.album === value) : photos;
                    setIndex(Math.max(0, next.indexOf(current)));
                    setAlbum(value);
                  }}>
                  <option value="">Все фотографии</option>
                  {albums.map(name => <option key={name}>{name}</option>)}
                </select>
              </label>
            )}
            <button aria-label={sizeLabel} title={sizeLabel} onClick={() => setExpanded(!expanded)}>
              {expanded ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
            <button ref={closeButton} aria-label="Закрыть" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="image relative overflow-hidden"
            onTouchStart={event => {
              const touch = event.touches[0];
              start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => { start.current = null; }}
            onTouchEnd={swipe}
          >
            <Image fill unoptimized src={current.src} alt={current.alt}
              className={expanded ? "object-contain" : "object-cover"} />
            {sequence.length > 1 && (
              <>
                <button className="photo-prev" aria-label="Предыдущая фотография" onClick={() => move(-1)}>
                  <ChevronLeft />
                </button>
                <button className="photo-next" aria-label="Следующая фотография" onClick={() => move(1)}>
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
