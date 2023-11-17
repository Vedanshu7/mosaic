# mosaic

Analytics dashboard built with React 18, TypeScript, Vite, and Tailwind CSS.

## Stack

- **Framework**: React 18 + TypeScript
- **Build**: Vite 4
- **Styling**: Tailwind CSS 3
- **Charts**: Recharts
- **Data fetching**: TanStack Query v4
- **Router**: React Router v6
- **Icons**: Lucide React
- **Testing**: Vitest + Testing Library

## Getting started

```bash
npm install
npm run dev
```

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run test` | Run unit tests |
| `npm run lint` | ESLint check |

## Structure

```
src/
  components/   Shared UI components
  pages/        Route-level page components
  hooks/        Custom React hooks
  lib/          Pure utilities (data, export, dates)
  contexts/     React context providers
  types/        TypeScript interfaces
  test/         Unit tests
```
