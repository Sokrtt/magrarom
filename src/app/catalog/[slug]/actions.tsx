"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function Share() {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setMessage("Ссылка скопирована");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setMessage(location.href);
    }
  }
  return <button onClick={share} aria-live="polite">{message || "Поделиться"}</button>;
}

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);

  function step(delta: number) {
    setIndex(value => (value + delta + images.length) % images.length);
    setZoom(false);
  }

  return (
    <div>
      <button className="large mount relative block w-full aspect-square overflow-hidden"
        aria-label="Увеличить фото" onClick={() => viewer.current?.showModal()}>
        <Image src={images[index]} alt={name} fill unoptimized loading="eager" className="object-cover" />
      </button>
      {images.length > 1 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {images.map((src, i) => (
            <button key={src} onClick={() => setIndex(i)} aria-pressed={i === index}>
              <Image src={src} alt={"Фото " + (i + 1)} width={60} height={60} unoptimized />
            </button>
          ))}
        </div>
      )}
      <dialog ref={viewer} aria-label={name} className="viewer" onClose={() => setZoom(false)}
        onKeyDown={event => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}>
        <div className="flex justify-between items-center p-4 gap-3">
          {name}
          {images.length > 1 && <>
            <button aria-label="Предыдущее фото" onClick={() => step(-1)}><ChevronLeft /></button>
            <button aria-label="Следующее фото" onClick={() => step(1)}><ChevronRight /></button>
          </>}
          <button aria-label="Закрыть" onClick={() => viewer.current?.close()}><X /></button>
        </div>
        <div className="overflow-auto">
          <button aria-label={zoom ? "Уменьшить" : "Увеличить"} aria-pressed={zoom}
            className="zoom relative block" onClick={() => setZoom(!zoom)}>
            <Image src={images[index]} alt={name} fill unoptimized className="object-contain" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
