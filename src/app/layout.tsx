import type { ReactNode } from "react";
import { Analytics } from "@/components/analytics";
import { FavoritesProvider } from "@/components/favorites";
import { site } from "@/data";
import "./globals.css";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const previews = await site.getCatalogPreviews();
  return (
    <html lang="ru">
      <head>
        {previews.map(src => <link key={src} rel="prefetch" as="image" href={src} fetchPriority="low" />)}
      </head>
      <body>
        <a className="skip" href="#main">Перейти к содержимому</a>
        <FavoritesProvider>{children}</FavoritesProvider>
        <Analytics />
      </body>
    </html>
  );
}
