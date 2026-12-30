import type { ProductDetails } from "./index";

// Предметы в порядке поступления из утверждённого макета.
export const products: ProductDetails[] = [
  {
    id: 1, slug: "grammofon", sku: "ANT-0002", name: "Граммофон", category: "Техника", priceKopecks: 1800000, image: "/demo/1.webp",
    description: "Граммофон с деревянным основанием и широким раструбом.",
  },
  {
    id: 0, slug: "farforovaya-shkatulka", sku: "ANT-0001", name: "Фарфоровая шкатулка", category: "Фарфор", priceKopecks: 480000, image: "/demo/0.webp",
    description: "Белая фарфоровая шкатулка с кобальтовым кантом и цветочной росписью. Золотистая линия подчёркивает волнистый край крышки.",
  },
  {
    id: 13, slug: "serebryanaya-solonka", sku: "ANT-0014", name: "Серебряная солонка", category: "Серебро", priceKopecks: null, image: "/demo/13.webp",
    description: "Серебряная солонка с гравировкой.",
  },
  {
    id: 4, slug: "kon-ogon", sku: "ANT-0005", name: "Конь-огонь", category: "Фарфор", priceKopecks: 500000, image: "/demo/4.webp",
    description: "Белая фарфоровая фигурка коня с золотистой гривой и хвостом.",
  },
  {
    id: 6, slug: "plastinochnyy-fotoapparat", sku: "ANT-0007", name: "Пластиночный фотоаппарат", category: "Техника", priceKopecks: 2500000, image: "/demo/6.webp",
    description: "Складная камера с деревянным корпусом и мехом.",
  },
  {
    id: 12, slug: "vaza-dlya-tsvetov", sku: "ANT-0013", name: "Ваза для цветов", category: "Фарфор", priceKopecks: 450000, image: "/demo/12.webp",
    description: "Белая фарфоровая ваза с цветочной росписью.",
  },
  {
    id: 3, slug: "chugunnaya-kofemolka", sku: "ANT-0004", name: "Чугунная кофемолка", category: "Для дома", priceKopecks: 2800000, image: "/demo/3.webp",
    description: "Ручная кофемолка с открытым выдвижным ящиком.",
  },
  {
    id: 5, slug: "mednye-monety", sku: "ANT-0006", name: "Медные монеты", category: "Нумизматика", priceKopecks: null, image: "/demo/5.webp",
    description: "Подборка медных монет в коллекционных планшетах.",
  },
  {
    id: 15, slug: "nabor-otkrytok", sku: "ANT-0016", name: "Набор открыток", category: "Открытки", priceKopecks: 30000, image: "/demo/15.webp",
    description: "Открытки с видами города.",
  },
  {
    id: 14, slug: "dvernoy-molotok-lev", sku: "ANT-0015", name: "Дверной молоток «Лев»", category: "Для дома", priceKopecks: 1500000, image: "/demo/14.webp",
    description: "Дверной молоток в форме головы льва.",
  },
  {
    id: 2, slug: "vaza-kluazone-0003", sku: "ANT-0003", name: "Ваза клуазоне", category: "Эмаль", priceKopecks: null, image: "/demo/2.webp",
    description: "Ваза с цветочным орнаментом в технике клуазоне.",
  },
  {
    id: 7, slug: "model-parovoza", sku: "ANT-0008", name: "Модель паровоза", category: "Модели", priceKopecks: null, image: "/demo/7.webp",
    description: "Модель паровоза с контрастными жёлтыми колёсами.",
  },
  {
    id: 9, slug: "parnye-vazy", sku: "ANT-0010", name: "Парные вазы", category: "Эмаль", priceKopecks: null, image: "/demo/9.webp",
    description: "Две вазы с растительным орнаментом на тёмном фоне.",
  },
  {
    id: 10, slug: "mamina-pesnya", sku: "ANT-0011", name: "Мамина песня", category: "Фарфор", priceKopecks: null, image: "/demo/10.webp",
    description: "Фарфоровая скульптурная композиция.",
  },
  {
    id: 8, slug: "vaza-kluazone-0009", sku: "ANT-0009", name: "Ваза клуазоне", category: "Эмаль", priceKopecks: null, image: "/demo/8.webp",
    description: "Ваза с узким горлышком и цветочным узором.",
  },
  {
    id: 11, slug: "ladya-iz-hrustalya", sku: "ANT-0012", name: "Ладья из хрусталя", category: "Хрусталь", priceKopecks: null, image: "/demo/11.webp",
    description: "Хрустальная ладья с узорчатым краем.",
  },
];
