import Image from "next/image";
import { Footer, Header } from "@/components/site-shell";
import { site } from "@/data";

export const metadata = { title: "Адреса филиалов · АнтикварЪ" };

export default async function ContactsPage() {
  const settings = await site.getSettings();

  return (
    <>
      <Header settings={settings} active="contacts" />
      <main className="mx-[var(--gutter)] my-[4vw] grid overflow-hidden rounded-[22px] bg-sand min-[761px]:grid-cols-2">
        <div className="px-[var(--gutter)] py-7 min-[761px]:p-[4vw]">
          <h1 className="text-[clamp(30px,3.8vw,64px)] leading-tight tracking-[-0.045em]">
            Наши адреса <span className="text-forest">в Омске</span>
          </h1>
          <ul className="my-6 grid gap-6">
            {settings.branches.map(branch => (
              <li key={branch.address}>
                <h2 className="mb-2 text-[clamp(18px,1.7vw,28px)]">{branch.address}</h2>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-forest underline underline-offset-4">
                  <a href={branch.route} target="_blank" rel="noopener"
                    aria-label={"Построить маршрут · " + branch.address}>Построить маршрут</a>
                  <a href={branch.map} target="_blank" rel="noopener"
                    aria-label={"Яндекс Карты · " + branch.address}>Яндекс Карты</a>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-base leading-relaxed">
            Перед визитом уточните часы работы на{" "}
            <a href="https://magrarom.ru/" target="_blank" rel="noopener" className="text-forest underline underline-offset-4">
              сайте салона
            </a>.
          </p>
        </div>
        <div className="relative min-h-48">
          <Image unoptimized fill src="/demo/salon.webp" className="object-cover" alt="" />
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
