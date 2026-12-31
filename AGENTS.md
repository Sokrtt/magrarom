# Правила разработки

- Ведите разработку в ветке `dev`. Обычные коммиты и push выполняйте в `dev`. Только по отдельному указанию обновить стенд выпускайте изменения в `main` и возвращайтесь в `dev`.

- Ведите общение, интерфейс и документацию на русском языке. Обновляйте docs/backlog.md и связанные документы при изменениях.
- Следуйте docs/roadmap.md. До согласования концепции оставьте стартовую страницу минимальной.
- Используйте App Router и строгий TypeScript. По умолчанию создавайте серверные компоненты. Изолируйте интерактивные части.
- Получайте данные через src/data. Не размещайте демонстрационные массивы в компонентах. Не придумывайте факты о салоне.
- Проверяйте доступность с клавиатуры и адаптивность от 320 px при работе над интерфейсом.
- Без прямого запроса не запускайте тяжёлые сборки, линтеры и тесты.
- Не изменяйте Warehouse, действующий сайт и VPS. Для интеграции и деплоя нужны отдельные указания. Не отправляйте локальные события в Метрику.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
