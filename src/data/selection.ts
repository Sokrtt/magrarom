// Порядок артикулов задаёт порядок карточек. Пустой список скрывает блок.
export const selection = {
  title: "Выбор салона",
  skus: ["WP-1423", "00050", "00049", "00051", "WP-1299", "ANT-0016", "ANT-0007", "ANT-0013"],
};

// Один артикул может входить в несколько подборок независимо от категории.
export const collections = [
  {
    slug: "omsk-na-otkrytkah",
    title: "Омск на открытках",
    skus: ["WP-1423", "00050", "00049", "00051", "WP-1299"],
  },
  {
    slug: "tsvetochnye-motivy",
    title: "Цветочные мотивы",
    skus: ["ANT-0001", "ANT-0003", "ANT-0013", "ANT-0010", "ANT-0009"],
  },
  {
    slug: "mehanizmy-proshlogo",
    title: "Механизмы прошлого",
    skus: ["ANT-0002", "ANT-0007", "ANT-0004", "ANT-0008"],
  },
  {
    slug: "k-servirovke",
    title: "К сервировке стола",
    skus: ["ANT-0014", "ANT-0012", "ANT-0013"],
  },
  {
    slug: "mir-zhivotnyh",
    title: "Мир животных",
    skus: ["ANT-0005", "ANT-0015"],
  },
];
