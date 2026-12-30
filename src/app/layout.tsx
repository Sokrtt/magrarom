import type { ReactNode } from "react";
import { Analytics } from "@/components/analytics";
import { FavoritesProvider } from "@/components/favorites";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <a className="skip" href="#main">Перейти к содержимому</a>
        <FavoritesProvider>{children}</FavoritesProvider>
        <Analytics />
      </body>
    </html>
  );
}
