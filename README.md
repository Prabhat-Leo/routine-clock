# Daily Routine Clock

A visual 12-hour analog routine clock built with React, TypeScript, and Vite. It anchors a rolling 12-hour ring to the start of your current activity so the active block is always displayed whole, spotlights it with a pop-out animation, and keeps the next several hours visible around a dark espresso-and-cream SVG dial.

**Live Demo:** https://prabhat-leo.github.io/routine-clock/

![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646cff?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3.2-6e9f18?logo=vitest&logoColor=white)

## Features

- **Activity-anchored 12-hour SVG dial** — `ringSegments()` starts the 12-hour ring where the current activity begins so it is always shown in full; the final block trims cleanly to close the ring.
- **Pop-out active spotlight** — Draws the current activity last with a cream outline, brightens its fill with `color-mix()`, adds a subtle dark stroke behind its label for contrast, and animates it out (`scale(1.22)`) with a drop shadow while dimming other blocks (`opacity: 0.65`) and tinting the second hand to match.
- **Bottom-right status toast** — Slides up in the bottom-right corner to briefly announce `Now: <activity> until <time>` whenever the active block changes.
- **Dynamic arc & label layout** — Shorter blocks narrow their stroke width so rounded caps stay within their time slot. Labels render when at least 30 minutes are shown, shrink for slots ≤ 60 minutes, stay centered on the arc, and flip on the bottom half to remain upright.
- **Midnight-safe time math** — Wraps cleanly across midnight (such as Sleep `22:00`–`06:00`) using modulo arithmetic.
- **Dev-mode preview & fast-forward** — In `npm run dev`, pick any time with the **Preview time** input, click **Fast forward / Pause** to step through the day at 1 minute per 50 ms, or click **Live** to return to real time.
- **Automated schedule tests** — Vitest verifies the schedule is gap-free and totals 24 hours (1440 min), `ringSegments()` starts with the active activity, stays contiguous, and totals 12 hours (720 min) at every minute of the day, and midnight/block boundaries resolve accurately.

## Architecture

```mermaid
flowchart LR
    S["src/schedule.ts<br/>24h Activity List"] --> T["src/time.ts<br/>toMinutes · duration<br/>activityAt · ringSegments"]
    A["src/App.tsx<br/>Live Clock · Toast<br/>Dev Preview &amp; Fast Forward"] --> T
    A --> D["src/ClockDial.tsx<br/>Activity-Anchored SVG Dial<br/>Pop Spotlight · Hands"]
    T --> D
    C["src/styles.css<br/>Espresso/Cream Theme<br/>Pop &amp; Toast Animations"] --> A
    C --> D
    V["src/time.test.ts<br/>Vitest Checks"] --> T
    V --> S
```

## Daily Schedule

The default schedule covers a full 24-hour cycle with zero gaps:

| Activity | Start | End | Duration | Color |
| --- | :---: | :---: | :---: | :---: |
| Sleep | `22:00` | `06:00` | 8h | `#4F3564` |
| Flex | `06:00` | `07:00` | 1h | `#31A09A` |
| Read | `07:00` | `07:45` | 45m | `#E46C54` |
| Prep | `07:45` | `09:00` | 1h 15m | `#4D7E9E` |
| College | `09:00` | `12:00` | 3h | `#295890` |
| Lunch | `12:00` | `13:00` | 1h | `#F0B340` |
| College | `13:00` | `15:45` | 2h 45m | `#295890` |
| Relax | `15:45` | `16:30` | 45m | `#5E7489` |
| Snack | `16:30` | `17:00` | 30m | `#E47D21` |
| Code | `17:00` | `18:00` | 1h | `#1E9CB2` |
| Gym | `18:00` | `19:00` | 1h | `#D84C33` |
| Recover | `19:00` | `19:30` | 30m | `#208D87` |
| Dinner | `19:30` | `20:00` | 30m | `#F0C93E` |
| Study | `20:00` | `22:00` | 2h | `#33864E` |

### Time Breakdown (24h)

```mermaid
pie showData
    title 24-Hour Routine Breakdown (minutes)
    "Sleep" : 480
    "College" : 345
    "Study" : 120
    "Prep" : 75
    "Flex" : 60
    "Lunch" : 60
    "Code" : 60
    "Gym" : 60
    "Read" : 45
    "Relax" : 45
    "Snack" : 30
    "Recover" : 30
    "Dinner" : 30
```

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # CI tests, build, and GitHub Pages deploy
├── index.html                     # Entry HTML document
├── package.json                   # Scripts and dependencies
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite configuration (base: './')
└── src/
    ├── main.tsx                   # React root and Figtree font imports
    ├── App.tsx                    # Live timer, status toast, dev preview & fast-forward
    ├── ClockDial.tsx              # Activity-anchored SVG dial, curved labels, pop spotlight, hands
    ├── schedule.ts                # Customizable 24-hour activity schedule
    ├── time.ts                    # Time conversion, midnight math, 12h ring slicing
    ├── time.test.ts               # Vitest unit tests (24h & 12h ring invariants)
    └── styles.css                 # Espresso/cream theme, pop & toast animations
```

## Getting Started

### Prerequisites

- Node.js 18+ (CI uses Node.js 22)
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. While in dev mode, use **Preview time**, **Fast forward / Pause**, and **Live** next to the clock to inspect the dial and activity transitions.

### Test & Build

```bash
npm test        # Run Vitest unit tests
npm run build   # Type-check with tsc and build production bundle to dist/
```

## Customizing Your Routine

Edit `src/schedule.ts` using 24-hour `HH:MM` times. Keep blocks in order so each activity's `end` matches the next activity's `start`:

```ts
export const schedule: Activity[] = [
  a('Sleep', '22:00', '06:00', '#4F3564'),
  a('Morning Routine', '06:00', '07:00', '#31A09A'),
  // ...
];
```

Run `npm test` to confirm your schedule stays continuous and totals exactly 24 hours.

## Android Home-Screen Widget

You can pin the live clock directly on your Android home screen using a web-widget app from the Play Store (for example, **Web Widget** or any similar URL-to-widget tool). Use one of the compact widget URLs so it fits neatly without scrollbars or the floating toast:

- **Clock + current activity:** `https://prabhat-leo.github.io/routine-clock/?widget=1`
- **Dial only (pure clock face):** `https://prabhat-leo.github.io/routine-clock/?widget=dial`

### Quick Setup

1. Install a web-widget app from Google Play.
2. Long-press your home screen → **Widgets** → add the web widget (3×3 or 4×3 works best).
3. Paste one of the URLs above and set the background color to `#221411` if the app asks.
4. Enable JavaScript in the widget settings and save.

*(Prefer no helper app? Open `https://prabhat-leo.github.io/routine-clock/` in Chrome → **⋮** → **Add to Home screen** for a full-screen standalone icon using the included web manifest and SVG clock icon.)*

## Deployment

Pushes to `main` automatically run tests, build the production bundle, and deploy the site to GitHub Pages via `.github/workflows/deploy.yml`.
