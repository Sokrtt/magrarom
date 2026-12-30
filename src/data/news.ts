export interface NewsSummary {
  slug: string;
  title: string;
  date: string;
  image: string;
}

type NewsBlock =
  | { type: "paragraph" | "heading"; text: string }
  | { type: "image"; src: string; alt: string };

export interface Publication extends NewsSummary {
  imageAlt: string;
  description: string;
  blocks: NewsBlock[];
  destination: "catalog" | "menu";
  event?: { start: string; location: string };
}

// Демонстрационные материалы из утверждённого прототипа.
export const publications: Publication[] = [
  {
    slug: "evropeyskiy-farfor",
    title: "Европейский фарфор в салоне",
    date: "2025-12-14",
    image: "/demo/tea.webp",
    imageAlt: "Фарфоровая чашка и блюдце с кобальтовой росписью",
    description: "В коллекции появились чайные пары и тройки из Европы. В чайной паре всего два предмета — чашка и блюдце. В тройке к ним добавляется небольшая тарелка для десерта.",
    blocks: [
      {
        type: "paragraph",
        text: "Рассмотрите кант, форму ручки и роспись. Особенно интересно сравнить, как один и тот же орнамент меняется на изогнутой стенке чашки и плоском блюдце.",
      },
    ],
    destination: "catalog",
  },
  {
    slug: "novoe-prostranstvo",
    title: "Новое пространство салона",
    date: "2025-08-31",
    image: "/demo/salon.webp",
    imageAlt: "Чайная пара на фоне вечерних огней и зелёных кресел",
    description: "В Омске на Ленина, 22 открылось пространство с антикварной мебелью из Европы.",
    blocks: [
      {
        type: "paragraph",
        text: "Приходите посмотреть мебель в интерьере. В зале можно оценить её пропорции, рассмотреть отделку и увидеть, как дерево выглядит при разном освещении.",
      },
    ],
    destination: "catalog",
  },
  {
    slug: "letnie-napitki",
    title: "Летние напитки в кофейне",
    date: "2025-05-22",
    image: "/demo/drinks.webp",
    imageAlt: "Столик с красными цветами, настольной лампой и расписной чашкой",
    description: "В кофейне появилась линейка прохладительных безалкогольных коктейлей.",
    blocks: [
      {
        type: "paragraph",
        text: "Среди сочетаний сезона — чай матча, молоко и персик. Загляните в кофейню после прогулки по салону и уточните у бариста, какие напитки можно попробовать сегодня.",
      },
    ],
    destination: "menu",
  },
];

export const news = publications.map(({ slug, title, date, image }) => ({ slug, title, date, image }));

export const cafeInvitation = {
  image: "/demo/room.webp",
  description: "Выберите столик у окна и сделайте паузу между знакомством с фарфором и поиском редких вещей.",
};
