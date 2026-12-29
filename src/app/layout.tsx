import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data";
import { FavoritesProvider } from "@/components/favorites";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { name, description } = await site.getSettings();
  return { title: name, description, robots: { index: false, follow: false } };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body><FavoritesProvider>{children}</FavoritesProvider></body>
    </html>
  );
}
