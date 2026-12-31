import Link from "next/link";
import { pageMetadata } from "@/data/seo";
import { site } from "@/data";
import { links } from "@/components/links";
import { Drinks } from "../drinks";

export const metadata = pageMetadata("/cafe/menu");

export default async function MenuPage() {
  const [cafe, settings] = await Promise.all([site.getCafe(), site.getSettings()]);
  const branch = settings.branches.find(item => item.cafe);
  return (
    <div className="menu-section">
      <Link prefetch={false} className="link" href={links.cafe}>Кофейня</Link>
      <h1>Меню кофейни</h1>
      {branch && <p>{settings.city}, {branch.address}</p>}
      <Drinks cafe={cafe} heading="h2" />
    </div>
  );
}
