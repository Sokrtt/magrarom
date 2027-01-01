import { site } from "@/data";
import { catalogQuery } from "@/data/catalog";

export async function GET(request: Request) {
  const query = catalogQuery(new URL(request.url).searchParams);
  return Response.json(await site.getCatalogPage(query), {
    headers: { "Cache-Control": "private, max-age=60" },
  });
}

// Список избранного не попадает в адрес, журналы URL или общий кеш.
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!Array.isArray(body) || body.length > 10000 || !body.every(Number.isSafeInteger)) {
    return new Response(null, { status: 400 });
  }
  const query = catalogQuery(new URL(request.url).searchParams);
  return Response.json(await site.getCatalogPage(query, body), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
