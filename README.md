# magrarom

[Макеты всех страниц и интерактивный прототип](docs/design/README.md)

Публичный сайт салона-кофейни «АнтикварЪ» в Омске. На первом этапе доступна только стартовая страница с локальными данными.

## Локальный запуск

Установите Node.js 24 и выполните в корне проекта

```sh
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000). Переменные окружения и внешние сервисы для запуска не нужны.

## Структура

- `src/app` — страницы Next.js, метаданные и глобальные стили Tailwind.
- `src/data` — типы и локальный источник данных.
- [Архитектура](docs/architecture.md) и [дизайн](docs/design-system.md).
- [Этапы](docs/roadmap.md) и [статус задач](docs/backlog.md).
- [Публичный API](docs/api-contract.md) и [Warehouse](docs/warehouse-integration.md).
- [SEO](docs/seo.md) и [сборка](docs/deployment.md).

Команды для ручной проверки по запросу — `npm run lint` и `npm run typecheck`.
