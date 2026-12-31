const city = "Омск";
const addresses = [
  {
    address: "ул. Ленина, 22", id: "lenina", cafe: false, point: "73.377246,54.979758",
    guide: {
      title: "От Юбилейного моста",
      text: "Перейдите по мосту с Любинского проспекта на южный берег Оми. Продолжайте по улице Ленина до дома № 22.",
    },
  },
  {
    address: "ул. Интернациональная, 35", id: "international", cafe: true, point: "73.369432,54.991364",
    guide: {
      title: "От Соборной площади",
      text: "Выйдите с площади на Интернациональную улицу. Салон и кофейня находятся в доме № 35.",
    },
  },
].map(({ address, ...details }) => {
  const destination = encodeURIComponent(city + ", " + address);
  return {
    address, ...details,
    map: "https://yandex.ru/maps/?text=" + destination,
    route: "https://yandex.ru/maps/?rtext=~" + destination,
  };
});

export const shell = {
  name: "АнтикварЪ",
  description: "Антикварный салон и кофейня в Омске",
  city,
  branches: addresses,
  market: "https://meshok.net/info/2353438/lots",
};
