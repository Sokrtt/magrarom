// Убирать подстановки по мере реализации маршрутов из docs/roadmap.md.
export function destination(path: string, screen: string) {
  return process.env.NODE_ENV === "development" ? "/preview#" + screen : path;
}

export const links = {
  catalog: destination("/catalog", "catalog"),
  cafe: destination("/cafe", "cafe"),
  menu: destination("/cafe/menu", "menu"),
  news: destination("/news", "news"),
  gallery: destination("/gallery", "gallery"),
  about: destination("/about", "about"),
  contacts: destination("/contacts", "visit"),
};
