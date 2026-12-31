"use client";

import { StatusPage } from "@/components/status-page";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <>
      <title>Ошибка загрузки · АнтикварЪ</title>
      <meta name="robots" content="noindex" />
      <StatusPage code={500} retry={retry} />
    </>
  );
}
