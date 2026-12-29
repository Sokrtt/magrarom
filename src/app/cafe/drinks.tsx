import type { CafeData } from "@/data/cafe";

const amount = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });

export function Drinks({ cafe, heading: Heading }: { cafe: CafeData; heading: "h2" | "h3" }) {
  return (
    <>
      <div className="menu grid">
        {cafe.sections.map(section => (
          <section key={section.title}>
            <Heading>{section.title}</Heading>
            <ul>
              {section.items.map(item => (
                <li className="item flex items-baseline" key={item.name + item.size}>
                  <span>
                    {item.name} <small>{item.size}</small>
                    {item.description && <small className="block">{item.description}</small>}
                  </span>
                  <b>{amount.format(item.priceKopecks / 100)} ₽</b>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {cafe.notice && <p><small>{cafe.notice}</small></p>}
    </>
  );
}
