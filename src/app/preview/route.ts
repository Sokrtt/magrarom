import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Временный просмотр ещё не реализованных экранов только в локальной разработке.
export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const html = await readFile(join(process.cwd(), "docs/design/index.html"), "utf8");
  return new Response(html.replaceAll('href="#catalog"', 'href="/catalog"').replaceAll('href="#home"', 'href="/"'), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
