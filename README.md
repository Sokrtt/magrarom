# magrarom

[Макеты всех страниц и интерактивный прототип](docs/design/README.md)

Публичный сайт салона-кофейни «АнтикварЪ» в Омске. Главная, каталог, карточки предметов, [кофейня](http://localhost:3000/cafe) и [меню](http://localhost:3000/cafe/menu) работают на локальных данных. Примеры — [/catalog](http://localhost:3000/catalog) и [/catalog/0](http://localhost:3000/catalog/0). Доступны [адреса филиалов](http://localhost:3000/contacts), [новости](http://localhost:3000/news) и [галерея](http://localhost:3000/gallery). В режиме разработки ссылки на будущие разделы открывают экраны из docs/design через /preview. В рабочей сборке просмотр макетов отключён. До реализации внутренних маршрутов сайт не готов к публикации.

## Локальный запуск

Установите Node.js 24 и выполните в корне проекта

```sh
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000). Переменные окружения и внешние сервисы для запуска не нужны.

## Структура

- `src/app` — страницы Next.js, метаданные и глобальные стили Tailwind.
- `src/components` — шапка, подвал, навигация, подборки и карточки.
- `public/demo` — оптимизированные изображения из утверждённого прототипа.
- `src/data` — типы и локальный источник данных.
- [Архитектура](docs/architecture.md) и [дизайн](docs/design-system.md).
- [Этапы](docs/roadmap.md) и [статус задач](docs/backlog.md).
- [Публичный API](docs/api-contract.md) и [Warehouse](docs/warehouse-integration.md).
- [SEO](docs/seo.md) и [сборка](docs/deployment.md).

Команды для ручной проверки по запросу — `npm run lint` и `npm run typecheck`.
