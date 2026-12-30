import { pageMetadata } from "@/data/seo";
import { site } from "@/data";
import { Footer, Header } from "@/components/site-shell";
import { PhotoAlbum } from "./photo-album";

export const metadata = pageMetadata("/gallery");

export default async function GalleryPage() {
  const [settings, albums] = await Promise.all([site.getSettings(), site.getGallery()]);
  return (
    <>
      <Header settings={settings} active="gallery" />
      <main id="main" tabIndex={-1} className="gallery">
        <h1>Галерея</h1>
        {albums.length ? <PhotoAlbum albums={albums} /> : <p>Фотографий пока нет.</p>}
      </main>
      <Footer settings={settings} />
    </>
  );
}
