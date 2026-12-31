import { StatusPage } from "@/components/status-page";

export const metadata = { title: "Страница не найдена · АнтикварЪ", robots: { index: false } };

export default function NotFound() {
  return <StatusPage code={404} />;
}
