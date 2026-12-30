"use client";

import { useState } from "react";
import type { SiteSettings } from "@/data";

type BranchInfoProps = Pick<SiteSettings, "city" | "branches"> & {
  heading: "h1" | "h2";
  note: string;
  website: string;
};

export function BranchInfo({ city, branches, heading: Heading, note, website }: BranchInfoProps) {
  const [selected, setSelected] = useState(0);
  const branch = branches[selected];

  return (
    <div className="copy">
      <div className="branch-heading flex flex-wrap items-center justify-between">
        <span className="eyebrow">В гостях у нас</span>
        {branches.length > 1 && (
          <label className="branch-choice relative">
            Выбрать филиал
            <select className="absolute inset-0 w-full opacity-0" aria-label="Выбрать филиал"
              value={selected} onChange={event => setSelected(Number(event.target.value))}>
              {branches.map(({ address }, index) => (
                <option key={address} value={index}>{address}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <Heading className="address" data-long={branch.address.length > 20} aria-live="polite">
        {city}, <a href={branch.map} target="_blank" rel="noopener"
          aria-label={branch.address + " на Яндекс Картах"}>{branch.address.replace(/^ул\. /, "")}</a>
      </Heading>
      <p>{note}</p>
      <div className="flex flex-wrap gap-x-[1em]">
        <a className="link" data-route href={branch.route} target="_blank" rel="noopener">Построить маршрут</a>
        <a className="link" href={website} target="_blank" rel="noopener">Сайт салона</a>
      </div>
    </div>
  );
}
