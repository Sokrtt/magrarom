import { products } from "./products";

export interface GalleryPhoto {
  src: string;
  title: string;
  alt: string;
}

export interface Album {
  title: string;
  photos: GalleryPhoto[];
}

const room = { src: "/demo/room.webp", title: "У окна", alt: "Столик с чашкой и вазой белых цветов у окна" };
const salon = { src: "/demo/salon.webp", title: "Вечер в салоне", alt: "Чайная пара на фоне вечерних огней и зелёных кресел" };
const tea = { src: "/demo/tea.webp", title: "Фарфор", alt: "Фарфоровая чашка и блюдце с кобальтовой росписью" };
const drinks = { src: "/demo/drinks.webp", title: "Интерьер кофейни", alt: "Столик с красными цветами, настольной лампой и расписной чашкой" };
const coffee = { src: "/demo/coffee.webp", title: "Капучино", alt: "Капучино в фарфоровой чашке и свежие круассаны" };
const pour = { src: "/demo/pour.webp", title: "За чашкой кофе", alt: "Кофе из медной турки наливают в чашку с синим узором" };

function objects(...ids: number[]): GalleryPhoto[] {
  return ids.flatMap(id => {
    const item = products.find(product => product.id === id);
    return item ? [{ src: item.image, title: item.name, alt: item.description }] : [];
  });
}

// Демонстрационные подборки. Первый снимок служит обложкой.
export const branchPhotos: Record<string, { album: Album; directions?: Album }> = {
  lenina: {
    album: { title: "Салон на Ленина", photos: [room, ...objects(6, 9, 15)] },
  },
  international: {
    album: { title: "Салон на Интернациональной", photos: [salon, drinks, tea, coffee] },
  },
};

export const gallery: Album[] = [
  { title: "Кофейня", photos: [pour, coffee, drinks, tea] },
  { title: "Фарфор и эмаль", photos: [tea, ...objects(0, 4, 12, 2, 8)] },
  { title: "Техника прошлого", photos: objects(6, 1, 3, 7) },
  { title: "На столе коллекционера", photos: objects(15, 5, 13, 14) },
];
