import { pageMetadata } from "@/data/seo";
import { site } from "@/data";
import { links } from "@/components/links";
import { Drinks } from "../drinks";

export const metadata = pageMetadata("/cafe/menu");

export default async function MenuPage() {
  const cafe = await site.getCafe();
  return (
    <div className="menu-section">
      <a className="link" href={links.cafe}>Кофейня</a>
      <h1>Меню кофейни</h1>
      <Drinks cafe={cafe} heading="h2" />
    </div>
  );
}
