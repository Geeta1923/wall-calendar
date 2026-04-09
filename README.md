# 🗓️ Wall Calendar — Interactive React Component

A polished, interactive wall calendar component built with **Next.js 14**, **Framer Motion**, and **date-fns**, featuring a physical wall calendar aesthetic.

---

## ✨ Features

### Core Requirements
- **Wall Calendar Aesthetic** — Ring binding, paper texture, hero image that changes each month
- **Day Range Selector** — Click start date → end date; visual states for start, end, and in-between days
- **Integrated Notes Section** — Month notes (auto-saved to `localStorage`) + range-specific notes
- **Fully Responsive** — Desktop: side-by-side layout; Mobile: vertically stacked

### Bonus Features
- **Dynamic monthly imagery** — Each month has a curated hero photo (via Unsplash) with smooth crossfade
- **Dark / Light mode toggle** — Persisted in `localStorage`, warm earthy tones in both modes
- **Holiday markers** — Small dot indicators on US holidays (2025–2026)
- **Framer Motion animations** — Page transitions, hero image crossfade, selection badge reveal
- **Auto-save notes** — Debounced writes to `localStorage` per month
- **Hover preview** — Hover to preview range before confirming end date
- **Today indicator** — Current date has a subtle ring outline

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/wall-calendar.git
cd wall-calendar

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## 🏗️ Architecture

```
src/
├── app/
│   ├── layout.jsx          # Root layout, font imports
│   └── page.jsx            # Entry point
├── components/
│   ├── WallCalendar.jsx    # Main component (orchestrator)
│   ├── CalendarGrid.jsx    # 7×6 day grid with range highlighting
│   ├── MonthHeader.jsx     # Month title + prev/next navigation
│   ├── NotesPanel.jsx      # Tabbed notes (month + range)
│   └── SelectionBadge.jsx  # Selection summary with clear button
├── hooks/
│   ├── useCalendar.js      # All date selection + navigation logic
│   └── useNotes.js         # Notes state + localStorage persistence
├── data/
│   └── calendarData.js     # Month images, holiday data
└── styles/
    └── globals.css         # CSS custom properties, animations, textures
```

### Design Decisions

- **Custom hooks** separate all state logic from UI — `useCalendar` handles selection/navigation, `useNotes` handles persistence
- **CSS custom properties** power dark/light theming — no runtime style recalculations
- **Framer Motion** `AnimatePresence` for month transitions ensures smooth UX without layout jank
- **No backend** — all persistence via `localStorage`; notes survive page refresh
- **Semantic HTML** with `aria-label` attributes for accessibility

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| < 1024px (mobile/tablet) | Hero image stacked on top, calendar below, notes below |
| ≥ 1024px (desktop) | Sidebar with image + notes on left, grid on right |

---

## 🎨 Design Choices

- **Typography**: Playfair Display (headings, italic month name) + DM Sans (body/numbers)
- **Color palette**: Warm earthy tones — ink browns, paper creams, accent red (#c0392b)
- **Physical calendar metaphor**: Metal ring binding, paper texture, drop shadow against wood wall
- **Month images**: Seasonal photos from Unsplash matching the mood of each month

---

## 🔧 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Framer Motion 11** — animations
- **date-fns 3** — date arithmetic
- **Tailwind CSS** — layout utilities
- **localStorage** — note persistence
