import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Временный просмотр ещё не реализованных экранов только в локальной разработке.
export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const html = await readFile(join(process.cwd(), "docs/design/index.html"), "utf8");
  const preview = html
    .replaceAll('href="#home"', 'href="/"')
    .replaceAll('href="#catalog"', 'href="/catalog"')
    .replaceAll('href="#cafe"', 'href="/cafe"')
    .replaceAll('href="#menu"', 'href="/cafe/menu"');
  return new Response(preview, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
