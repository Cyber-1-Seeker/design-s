# Atlas — intro page

Страница вступления Atlas (Next.js + React).

## Запуск

Всё устанавливается **только в эту папку** (`node_modules`, кэш npm — локально).

```powershell
cd "C:\Users\WayChina06\Desktop\Новая папка\atlas-web"
npm.cmd install --cache ".\.npm-cache"
npm.cmd run dev
```

Открой [http://localhost:3000](http://localhost:3000).

## Стек

- Next.js 15 (App Router) + React 19 + TypeScript
- CSS Modules + design tokens (day/night)
- Framer Motion (вход и scroll-reveal, уважает reduced motion)
- Шрифты: Syne / Manrope / JetBrains Mono
- Картинки: `public/images/`

## Структура

- `src/app` — layout и intro page
- `src/components` — Nav, Hero, About, Modules, Manifesto, Footer
- `public/images` — hero / about / modules assets
