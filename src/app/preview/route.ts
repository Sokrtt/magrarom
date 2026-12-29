import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Временный просмотр ещё не реализованных экранов только в локальной разработке.
export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const html = await readFile(join(process.cwd(), "docs/design/index.html"), "utf8");
  const preview = html
    .replaceAll('href="#visit"', 'href="/contacts"')
    .replace(/<span class="label">Визит<\/span>[^<]*<a [^>]+>Яндекс Карты<\/a>/, '<a href="/contacts">Адреса филиалов</a>')
    .replace('Омск, <em>Ленина, 22</em>', 'Наши адреса <em>в Омске</em>')
    .replace(/<a class="link" [^>]+>Построить маршрут<\/a>/, '<a class="link" href="/contacts">Адреса и маршруты</a>')
    .replaceAll('href="#gallery"', 'href="/gallery"')
    .replaceAll('href="#news"', 'href="/news"')
    .replaceAll('href="#home"', 'href="/"')
    .replaceAll('href="#catalog"', 'href="/catalog"')
    .replaceAll('href="#cafe"', 'href="/cafe"')
    .replaceAll('href="#menu"', 'href="/cafe/menu"');
  return new Response(preview, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
