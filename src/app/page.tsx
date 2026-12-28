import { site } from "@/data";

export default async function Home() {
  const { name, description } = await site.getSettings();

  return (
    <main className="grid min-h-svh place-content-center gap-4 px-5 text-center">
      <h1 className="font-serif text-5xl sm:text-7xl">{name}</h1>
      <p>{description}</p>
    </main>
  );
}
