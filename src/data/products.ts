import type { Product } from "./index";

// Предметы в порядке поступления из утверждённого макета.
export const products: Product[] = [
  {
    id: 1, name: "Граммофон", category: "Техника", priceKopecks: 1800000, image: "/demo/1.webp",
  },
  {
    id: 0, name: "Фарфоровая шкатулка", category: "Фарфор", priceKopecks: 480000, image: "/demo/0.webp",
  },
  {
    id: 13, name: "Серебряная солонка", category: "Серебро", priceKopecks: null, image: "/demo/13.webp",
  },
  {
    id: 4, name: "Конь-огонь", category: "Фарфор", priceKopecks: 500000, image: "/demo/4.webp",
  },
  {
    id: 6, name: "Пластиночный фотоаппарат", category: "Техника", priceKopecks: 2500000, image: "/demo/6.webp",
  },
  {
    id: 12, name: "Ваза для цветов", category: "Фарфор", priceKopecks: 450000, image: "/demo/12.webp",
  },
  {
    id: 3, name: "Чугунная кофемолка", category: "Для дома", priceKopecks: 2800000, image: "/demo/3.webp",
  },
  {
    id: 5, name: "Медные монеты", category: "Нумизматика", priceKopecks: null, image: "/demo/5.webp",
  },
  {
    id: 15, name: "Набор открыток", category: "Открытки", priceKopecks: 30000, image: "/demo/15.webp",
  },
  {
    id: 14, name: "Дверной молоток «Лев»", category: "Для дома", priceKopecks: 1500000, image: "/demo/14.webp",
  },
  {
    id: 2, name: "Ваза клуазоне", category: "Эмаль", priceKopecks: null, image: "/demo/2.webp",
  },
  {
    id: 7, name: "Модель паровоза", category: "Модели", priceKopecks: null, image: "/demo/7.webp",
  },
  {
    id: 9, name: "Парные вазы", category: "Эмаль", priceKopecks: null, image: "/demo/9.webp",
  },
  {
    id: 10, name: "Мамина песня", category: "Фарфор", priceKopecks: null, image: "/demo/10.webp",
  },
  {
    id: 8, name: "Ваза клуазоне", category: "Эмаль", priceKopecks: null, image: "/demo/8.webp",
  },
  {
    id: 11, name: "Ладья из хрусталя", category: "Хрусталь", priceKopecks: null, image: "/demo/11.webp",
  },
];
