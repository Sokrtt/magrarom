"use client";

import { useId, useState } from "react";
import { PhotoAlbum } from "@/app/gallery/photo-album";
import type { SiteSettings } from "@/data";

type Branch = SiteSettings["branches"][number];

export function BranchInfo({ branch }: { branch: Branch }) {
  const id = useId();
  const hasPhotos = branch.album.photos.length > 0;
  const [guide, setGuide] = useState(!hasPhotos);

  function showOnMap() {
    const pin = document.getElementById("map-" + branch.id);
    pin?.focus({ preventScroll: true });
    pin?.closest("section")?.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section aria-labelledby={id}>
      <div className="eyebrow">{branch.cafe ? "Салон и кофейня" : "Антикварный салон"}</div>
      <h2 id={id}>{branch.address}</h2>
      {branch.hours && <p>{branch.hours}</p>}
      {branch.phone && <a href={"tel:" + branch.phone.replace(/[^+0-9]/g, "")}>{branch.phone}</a>}
      {hasPhotos && (
        <div className="branch-tabs" role="tablist" aria-labelledby={id}
          onKeyDown={event => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "End" || (event.key !== "Home" && !guide);
            setGuide(next);
            event.currentTarget.querySelectorAll("button")[Number(next)].focus();
          }}>
          <button role="tab" id={id + "-photos"} aria-selected={!guide} aria-controls={id + "-album"}
            tabIndex={guide ? -1 : 0} onClick={() => setGuide(false)}>Фотографии</button>
          <button role="tab" id={id + "-route"} aria-selected={guide} aria-controls={id + "-guide"}
            tabIndex={guide ? 0 : -1} onClick={() => setGuide(true)}>Как пройти</button>
        </div>
      )}
      {hasPhotos && (
        <div role="tabpanel" id={id + "-album"} aria-labelledby={id + "-photos"} hidden={guide}>
          <PhotoAlbum albums={[branch.album]} preview="branch" />
        </div>
      )}
      <div role={hasPhotos ? "tabpanel" : undefined} id={id + "-guide"}
        aria-labelledby={hasPhotos ? id + "-route" : undefined} hidden={!guide}
        tabIndex={hasPhotos && !branch.directions?.photos.length ? 0 : undefined}>
        {branch.directions?.photos.length ? (
          <PhotoAlbum albums={[branch.directions]} preview="branch" />
        ) : (
          <div className="branch-guide">
            <h3>{branch.guide.title}</h3>
            <p>{branch.guide.text}</p>
          </div>
        )}
      </div>
      <div className="branch-links">
        <a className="salon-action" data-route href={branch.route} target="_blank" rel="noopener"
          aria-label={"Построить маршрут — " + branch.address}>Построить маршрут</a>
        <button className="salon-link" onClick={showOnMap} aria-label={"На схеме — " + branch.address}>На схеме</button>
      </div>
    </section>
  );
}
