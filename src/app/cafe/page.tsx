import Link from "next/link";
import { Locations } from "@/components/structured-data";
import { pageMetadata } from "@/data/seo";
import Image from "next/image";
import { site } from "@/data";
import { links } from "@/components/links";
import { Drinks } from "./drinks";

export const metadata = pageMetadata("/cafe");

export default async function CafePage() {
  const [cafe, settings] = await Promise.all([site.getCafe(), site.getSettings()]);
  return (
    <>
      <Locations settings={settings} cafe />
      <div className="layout grid items-center overflow-hidden">
        <div className="brew relative">
          <Image unoptimized fill loading="eager" src={cafe.image} alt="" className="object-cover" />
        </div>
        <div className="copy">
          <div className="eyebrow">{settings.name} · {settings.city}</div>
          <h1>Кофейня <em>в салоне</em></h1>
          <p>{cafe.description}</p>
          <Link prefetch={false} className="cta" href={links.menu}>Смотреть меню</Link>
        </div>
      </div>
      <section className="menu-section">
        <div className="tools flex items-center">
          <h2>Меню</h2>
          <Link prefetch={false} className="link" href={links.contacts}>Как добраться</Link>
        </div>
        <Drinks cafe={cafe} heading="h3" />
      </section>
    </>
  );
}
