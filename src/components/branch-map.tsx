import { Coffee, Store } from "lucide-react";
import type { SiteSettings } from "@/data";
import "./branch-map.css";

// Локальная проекция подложки omsk-centre.svg (1200 × 500).
function position(point: string) {
  const [longitude, latitude] = point.split(",").map(Number);
  const x = 600 + (longitude - 73.37334) * 13700;
  const y = 250 + (54.98556 - latitude) * 24000;
  return { left: x / 12 + "%", top: y / 5 + "%" };
}

export function BranchMap({ branches }: Pick<SiteSettings, "branches">) {
  return (
    <section className="branch-map" aria-label="Схема расположения филиалов в центре Омска">
      <div className="map-plane">
        <div className="map-labels" aria-hidden="true">
          <span className="water irtysh">Иртыш</span>
          <span className="water om">Омь</span>
          <span className="street path">Красный Путь</span>
          <span className="street lenin">ул. Ленина</span>
          <span className="street october">ул. 10 лет Октября</span>
          <span className="street lermontov">ул. Лермонтова</span>
          <span className="bridge">Юбилейный мост</span>
        </div>
        {branches.map(branch => (
          <a key={branch.id} id={"map-" + branch.id} style={position(branch.point)} className="map-pin" data-below={branch.id === "lenina"} data-route
            href={branch.route} target="_blank" rel="noopener">
            <span className="pin-card">
              {branch.cafe ? <Coffee /> : <Store />}
              <span>{branch.address.replace(/^ул\. /, "")}</span>
            </span>
            <span className="sr-only">Построить маршрут в Яндекс Картах</span>
          </a>
        ))}
      </div>
      <a className="map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>
    </section>
  );
}
