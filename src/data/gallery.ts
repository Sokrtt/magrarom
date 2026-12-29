export interface GalleryPhoto {
  src: string;
  title: string;
  alt: string;
  album: string;
}

// Демонстрационные фотографии из утверждённого макета.
export const gallery: GalleryPhoto[] = [
  {
    src: "/demo/room.webp",
    title: "У окна",
    alt: "Столик с чашкой и вазой белых цветов у окна",
    album: "Салон",
  },
  {
    src: "/demo/salon.webp",
    title: "Вечер в салоне",
    alt: "Чайная пара на фоне вечерних огней и зелёных кресел",
    album: "Салон",
  },
  {
    src: "/demo/tea.webp",
    title: "Фарфор",
    alt: "Фарфоровая чашка и блюдце с кобальтовой росписью",
    album: "Салон",
  },
  {
    src: "/demo/drinks.webp",
    title: "Интерьер кофейни",
    alt: "Столик с красными цветами, настольной лампой и расписной чашкой",
    album: "Кофейня",
  },
  {
    src: "/demo/coffee.webp",
    title: "Капучино",
    alt: "Капучино в фарфоровой чашке и свежие круассаны",
    album: "Кофейня",
  },
  {
    src: "/demo/pour.webp",
    title: "За чашкой кофе",
    alt: "Кофе из медной турки наливают в чашку с синим узором",
    album: "Кофейня",
  },
];
