# Daily Routine Clock

A visual rolling 12-hour analog routine clock built with React, TypeScript, and Vite. It continuously displays the next 12 hours of your 24-hour schedule around a dark espresso-and-cream SVG dial, spotlights the active block with a pop-out animation, and fades elapsed time away behind a moving marble with drifting sand particles.

**Live Demo:** https://prabhat-leo.github.io/routine-clock/

![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646cff?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3.2-6e9f18?logo=vitest&logoColor=white)

## Features

- **Rolling 12-hour SVG dial** — Continuously displays the upcoming 12 hours from the current moment rather than static AM/PM halves.
- **Pop-out active spotlight** — Draws the current activity last with a cream outline, bounce pop animation (`scale(1.14)`), and drop shadow while dimming other blocks (`opacity: 0.65`) and tinting the second hand to match the active block.
- **Marble & sand-fade transition** — A cream marble rides along the current-time head, kicking up drifting sand grains (disabled automatically when `prefers-reduced-motion: reduce` is set) while an SVG turbulence mask fades blocks out at `now` (20 min) and in 12 hours ahead (40 min).
- **Status toast banner** — Briefly announces the current activity and its end time (`Now: <activity> until <time>`) whenever the active block changes.
- **Dynamic arc & label layout** — Shorter blocks narrow their stroke width so rounded caps stay within their time slot. Labels show when at least 30 minutes remain visible, shrink for slots ≤ 60 minutes, stay centered on the visible span, and flip on the bottom half to remain upright.
- **Midnight-safe time math** — Evaluates previous, current, and next day offsets (`-1440`, `0`, `1440`) so blocks crossing midnight (like Sleep `22:00`–`06:00`) flow seamlessly.
- **Dev-mode preview & fast-forward** — In `npm run dev`, pick any time with the **Preview time** input, click **Fast forward / Pause** to step through the day at 1 minute per 50 ms, or click **Live** to return to real time.
- **Automated schedule tests** — Vitest verifies the schedule is gap-free and totals 24 hours (1440 min), the rolling dial totals exactly 12 hours (720 min) at every minute of the day, and boundary lookups match.

## Architecture

```mermaid
flowchart LR
    S["src/schedule.ts<br/>24h Activity List"] --> T["src/time.ts<br/>toMinutes · duration<br/>activityAt · upcoming"]
    A["src/App.tsx<br/>Live Clock · Toast<br/>Dev Preview &amp; Fast Forward"] --> T
    A --> D["src/ClockDial.tsx<br/>Rolling SVG Dial<br/>Sand Mask · Marble · Pop"]
    T --> D
    C["src/styles.css<br/>Espresso/Cream Theme<br/>Motion &amp; Toast Styles"] --> A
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
    ├── ClockDial.tsx              # Rolling SVG dial, sand mask, marble, curved labels, hands
    ├── schedule.ts                # Customizable 24-hour activity schedule
    ├── time.ts                    # Time conversion, midnight math, upcoming 12h window
    ├── time.test.ts               # Vitest unit tests (24h & rolling 12h invariants)
    └── styles.css                 # Espresso/cream theme, drift/pop/toast animations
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

Open the local URL shown by Vite. While in dev mode, use **Preview time**, **Fast forward / Pause**, and **Live** next to the clock to inspect the rolling dial and transitions.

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

## Deployment

Pushes to `main` automatically run tests, build the production bundle, and deploy the site to GitHub Pages via `.github/workflows/deploy.yml`.
