# TURBO DEVS — frontend (React + TypeScript + Tailwind + i18next)
Страницы: `/` · `/services` · `/about` · `/projects` · `/why` · `/pricing` · `/contacts` · `/privacy`. Языки: RU / KY / EN.
Весь контент приходит из backend (`GET /api/content`) и редактируется в админке.
## Запуск
`cp .env.example .env` (VITE_API_URL — адрес backend) → `npm install` → `npm run dev`
## Деплой (Vercel)
Framework: Vite, build `npm run build`, output `dist`, env `VITE_API_URL`. `vercel.json` уже настроен под SPA.
Переводы интерфейса: `src/locales/*.json` (кыргызский стоит проверить носителем).
