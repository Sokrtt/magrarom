import Link from "next/link";
import { shell } from "@/data/shell";
import { CategoryIcon } from "./category-icon";
import { Footer, Header } from "./site-shell";
import "./status-page.css";

export function StatusPage({ code, retry }: { code: 404 | 500; retry?: () => void }) {
  const missing = code === 404;
  return (
    <>
      <Header settings={shell} />
      <main id="main" tabIndex={-1} className="status-page">
        <div className="status-art" aria-hidden="true">
          {missing ? "4" : "5"}<CategoryIcon icon={missing ? "porcelain" : "camera"} />{missing ? "4" : "0"}
        </div>
        <div>
          <p className="label">Ошибка {code}</p>
          <h1>{missing ? "Страница не найдена" : "Не удалось открыть страницу"}</h1>
          <p>{missing
            ? "Возможно, адрес изменился. Попробуйте найти предмет в каталоге по названию или артикулу."
            : "Попробуйте загрузить страницу ещё раз. Если ошибка повторится, вернитесь чуть позже."}</p>
          <div className="status-actions">
            {missing ? <Link prefetch={false} href="/catalog">Перейти в каталог</Link> : <button onClick={retry}>Повторить попытку</button>}
            <Link prefetch={false} href="/">На главную</Link>
          </div>
        </div>
      </main>
      <Footer settings={shell} />
    </>
  );
}
