export interface CafeData {
  title: string;
  description: string;
  image: string;
  notice?: string;
  sections: {
    title: string;
    items: {
      name: string;
      size: string;
      priceKopecks: number;
      description?: string;
    }[];
  }[];
}

export const cafe: CafeData = {
  title: "Кофейня в салоне",
  description: "Наша кофейня находится на Интернациональной, 35. Здесь можно заказать кофе, чай и сезонные напитки. В салоне на Ленина, 22 тоже могут приготовить кофе.",
  image: "/demo/coffee.webp",
  notice: "Демонстрационное меню. Состав и цены приведены для примера.",
  sections: [
    {
      title: "Кофе",
      items: [
        { name: "Эспрессо", size: "30 мл", priceKopecks: 15000 },
        { name: "Американо", size: "180 мл", priceKopecks: 18000 },
        { name: "Капучино", size: "200 мл", priceKopecks: 23000 },
        { name: "Латте", size: "300 мл", priceKopecks: 27000 },
      ],
    },
    {
      title: "Чай и прохладительные напитки",
      items: [
        { name: "Чёрный чай", size: "400 мл", priceKopecks: 24000 },
        { name: "Зелёный чай", size: "400 мл", priceKopecks: 24000 },
        { name: "Летний сад", size: "300 мл", priceKopecks: 32000 },
        { name: "Космо", size: "300 мл", priceKopecks: 34000 },
      ],
    },
  ],
};
