"use client";

import { StatusPage } from "@/components/status-page";
import "./globals.css";

export default function GlobalError() {
  return (
    <html lang="ru">
      <head>
        <title>Ошибка загрузки · АнтикварЪ</title>
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <a className="skip" href="#main">Перейти к содержимому</a>
        <StatusPage code={500} retry={() => window.location.reload()} />
      </body>
    </html>
  );
}
