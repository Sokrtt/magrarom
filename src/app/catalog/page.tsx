import { connection } from "next/server";
import { site } from "@/data";
import { Catalog } from "./catalog";

export const metadata = { title: "Коллекция салона · АнтикварЪ" };

export default async function CatalogPage() {
  await connection();
  const products = await site.getCatalog();
  return (
    <>
      <div className="crumb"><a href="/">Главная</a>　/　Каталог</div>
      <h1 className="title">Коллекция <em>салона</em></h1>
      <Catalog products={products} />
    </>
  );
}
