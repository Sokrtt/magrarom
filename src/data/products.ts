import type { ProductDetails } from "./index";

// Издания из каталога magrarom.ru. WP-* используется только как внутренний код при отсутствии артикула.
export const omskAlbums: ProductDetails[] = [
  {
    id: 1423, sku: "WP-1423", slug: "gorod-omsk-na-pochtovyh-otkrytkah",
    name: "Комплект «Город Омск на почтовых открытках»", category: "Альбомы", priceKopecks: 500000,
    description: "Коллекционная серия из пяти подарочных альбомов об Омске. В комплект входят четыре тематических издания и юбилейное собрание из более чем 330 открыток. К серии прилагается подарочный набор открыток.",
    image: "/omsk/komplekt.webp",
    otherImages: ["/omsk/komplekt-1.webp", "/omsk/ulitsy.webp", "/omsk/zdaniya.webp", "/omsk/komplekt-4.webp", "/omsk/zhizn.webp"],
  },
  {
    id: 898, sku: "00050", slug: "vidy-omska-i-okrestnostey",
    name: "Альбом «Виды Омска и окрестностей»", category: "Альбомы", priceKopecks: 350000,
    description: "Подарочное издание к 300-летию Омска. На старых открытках рядом с городскими видами и пейзажами окрестностей встречаются портреты и сцены из повседневной жизни омичей.",
    image: "/omsk/vidy.webp", otherImages: ["/omsk/vidy-1.webp", "/omsk/vidy-2.webp"],
  },
  {
    id: 889, sku: "00049", slug: "zdaniya-i-forshtadty-starogo-omska",
    name: "Альбом «Здания и форштадты старого Омска»", category: "Альбомы", priceKopecks: 50000,
    description: "Здания и исторические предместья Омска на открытках из частной коллекции. К каждому изображению составители добавили рассказ об этом месте.",
    image: "/omsk/zdaniya.webp", otherImages: [1, 2, 3, 4, 5, 6].map(n => "/omsk/zdaniya-" + n + ".webp"),
  },
  {
    id: 902, sku: "00051", slug: "ulitsy-starogo-omska",
    name: "Альбом «Улицы старого Омска»", category: "Альбомы", priceKopecks: 50000,
    description: "Прогулка по улицам старого Омска в открытках из частного собрания. Историю улиц можно проследить по иллюстрациям и комментариям к каждому виду.",
    image: "/omsk/ulitsy.webp", otherImages: ["/omsk/ulitsy-1.webp", "/omsk/ulitsy-2.webp"],
  },
  {
    id: 1299, sku: "WP-1299", slug: "gorodskaya-zhizn-starogo-omska",
    name: "Альбом «Городская жизнь старого Омска»", category: "Альбомы", priceKopecks: 50000,
    description: "Как строили мосты и какую рыбу ловили в Иртыше? Цветные и чёрно-белые снимки знакомят с занятиями омичей и событиями в городе со второй половины XIX века.",
    image: "/omsk/zhizn.webp", otherImages: ["/omsk/zhizn-1.webp"],
  },
];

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
  ...omskAlbums,
];
