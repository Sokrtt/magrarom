import type { SiteSettings } from "@/data";

type BranchInfoProps = Pick<SiteSettings, "city" | "branches"> & {
  heading: "h1" | "h2";
};

export function BranchInfo({ city, branches, heading: Heading }: BranchInfoProps) {
  return (
    <section className="visit">
      <Heading>Наши филиалы <em>· {city}</em></Heading>
      <ul className="branches grid">
        {branches.map(branch => (
          <li key={branch.address}>
            <a className="address" href={branch.map} target="_blank" rel="noopener"
              aria-label={branch.address + " на Яндекс Картах"}>
              {branch.address}
            </a>
            <a className="link" data-route href={branch.route} target="_blank" rel="noopener"
              aria-label={"Построить маршрут — " + branch.address}>
              Построить маршрут
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
