# Atlas — intro page (active)

Активная версия intro-страницы Atlas (Next.js + React).

Снимок предыдущего уровня: `../atlas-web-v1-snapshot`

## Запуск

Всё устанавливается **только в эту папку**.

```powershell
cd "C:\Users\WayChina06\Desktop\Новая папка\atlas-web"
npm.cmd install --cache ".\.npm-cache"
npm.cmd run dev
```

Открой [http://localhost:3000](http://localhost:3000).

## Стек

- Next.js 15 (App Router) + React 19 + TypeScript
- CSS Modules + design tokens (day/night)
- Framer Motion
- Syne / Manrope / JetBrains Mono

## Страницы

| URL | Что |
|-----|-----|
| `/` | Intro (лендинг) |
| `/app` | **Карта Atlas** — единый хаб модулей без вкладок |

## Карта `/app`

Два режима (переключатель в шапке):

| Режим | Что |
|-------|-----|
| **Карта** | Зоны + точки, обзор всей системы |
| **Дорожка** | Кольцевой маршрут; персонаж идёт к месту, панель показывает контент |

- 4 территории: SkillQuest, Productivity, Dual-Day, Dashboard
- Languages / Knowledge — на горизонте («скоро»)
- Day / Night как на intro

## UX intro

- Scroll progress, section rail, product explorer, mobile dock
