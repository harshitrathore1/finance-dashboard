# FinSight — Finance Dashboard

A finance dashboard that visualizes income and expenses with mock data, interactive charts, and role-based editing. Built as a single-page experience with a dark, neon-accented UI.

## Tech stack

- **React 19** with **Vite 8** (JavaScript)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Recharts** for line, pie (donut), and bar charts
- **Zustand** with **persist** middleware (`localStorage`) for transactions and role
- **React Router** for client-side routing (`/`, `/transactions`, `/insights`)
- **date-fns** for dates and month helpers
- **lucide-react** for icons

## Setup

```bash
git clone <your-repo-url>
cd finance-dashboard
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

```

## Features

Dashboard — Balance, income, expenses, savings rate (with month-over-month hints), 6-month balance trend (line chart with glow), spending by category (donut + legend), recent transactions

Transactions — Search, category/type filters, sort, reset; responsive table; add / edit / delete (admin); persisted data

Insights — Highest spending category, monthly income vs expenses (grouped bars), top 3 expense categories, largest expense, average monthly spend, spending streak (consecutive months over ₹5,000)

Layout — Fixed **FinSight** sidebar (240px) on **large screens (1024px+)**, hamburger + overlay on **tablet**, bottom navigation on **mobile (&lt;768px)**

Role switcher — **Viewer** (read-only) vs **Admin** (full CRUD), persisted in `localStorage`

Theming — Dark-first palette, glass-style cards, mint accent (`#4FFFB0`), danger red for expenses (`#FF4F6A`), DM Sans + Space Mono (numbers)

## Role switching
Viewer - View-only banner, no “Add transaction” control, no Actions column in the table 
Admin - Add (FAB / desktop button), edit modal, delete with confirmation |

The active role appears as a badge in the top bar (sky tint for Viewer, amber for Admin).



## Project structure -

```
src/
  components/     Layout, Sidebar, Topbar, cards, filters, modals, rows
  pages/          Dashboard, Transactions, Insights
  store/          useFinanceStore (Zustand + persist)
  data/           mockData.js
  utils/          formatCurrency, dateHelpers, chartTheme, categoryColors
  App.jsx
  main.jsx
  index.css
```
