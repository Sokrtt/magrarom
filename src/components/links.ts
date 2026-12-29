// Убирать подстановки по мере реализации маршрутов из docs/roadmap.md.
export function destination(path: string, screen: string) {
  return process.env.NODE_ENV === "development" ? "/preview#" + screen : path;
}

export const links = {
  catalog: "/catalog",
  cafe: "/cafe",
  menu: "/cafe/menu",
  news: destination("/news", "news"),
  gallery: destination("/gallery", "gallery"),
  about: destination("/about", "about"),
  contacts: destination("/contacts", "visit"),
};
