# Main Street AI — Frontend Architecture

Enterprise-style feature-slice architecture for the marketing site and dashboard.
This is a **Vite + React 19 + TypeScript** app built on Tailwind CSS v4 design tokens.

## Stack

| Concern                         | Tool                                                       |
| ------------------------------- | ---------------------------------------------------------- |
| Build tool                      | Vite 8                                                     |
| UI framework                    | React 19                                                   |
| Language                        | TypeScript (strict)                                        |
| Styling                         | Tailwind CSS v4 (CSS-first `@theme` tokens)                |
| Motion (installed, wired later) | Framer Motion, GSAP, Lenis                                 |
| Routing                         | React Router 7                                             |
| Server state                    | TanStack React Query 5                                     |
| Icons                           | Lucide                                                     |
| Headless primitives             | Radix UI (Dialog, Accordion, Tooltip, Select, Label, Slot) |
| Lint / Format                   | ESLint (flat config) / Prettier + tailwind plugin          |

## Folder architecture

```
src/
├── app/                 App shell: providers, routing, page layouts
│   ├── providers.tsx        Global providers (React Query, Tooltip, motion later)
│   ├── router.tsx           Route map (owned by app-shell team)
│   └── layouts/             App layouts
├── components/
│   ├── ui/                  Design-system library (design-system team)
│   │   └── index.ts         Barrel export
│   └── shared/              Shared business components composed from ui
├── features/             Feature slices; one folder per section/team
│   └── home/                Placeholder home page (smoke test only)
├── hooks/                Generic reusable hooks (disclosure, media query, ...)
├── lib/                  Shared utilities (cn, query-client, analytics, routes)
├── styles/               Global CSS + Tailwind v4 design tokens
└── types/                Shared domain types
```

## Ownership rules

1. **One owner per artifact.** `components/ui` is owned by the design-system
   team; `app/router.tsx` by the app-shell team; feature sections live under
   `features/<section>/`.
2. **Forking is forbidden.** If a feature needs something from `ui`, `lib`, or
   `hooks`, extend the owned package — never duplicate it.
3. **Design values only via tokens.** Stylelint and code review reject raw
   colors/spacing outside `src/styles/global.css`.
4. **No fabricated data.** Sections render from API contracts or owned mock
   schemas behind explicit flags.

## Commands

```bash
npm run dev           # start dev server (port 5173, /api → localhost:8000)
npm run build         # typecheck + production build
npm run typecheck     # TypeScript build mode check
npm run lint          # ESLint
npm run format        # Prettier write
npm run format:check  # Prettier check
```
