# Daily Routine Clock

A visual 24-hour analog routine clock built with React, TypeScript, and Vite. It maps your daily schedule onto a 12-hour AM/PM SVG dial, highlights the current activity in real time, and dims the rest of the day so you can see where you are at a glance.

**Live Demo:** https://prabhat-leo.github.io/routine-clock/

![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646cff?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3.2-6e9f18?logo=vitest&logoColor=white)

## Features

- **12-hour AM/PM SVG dial** — Automatically switches between the morning (00:00–12:00) and afternoon/evening (12:00–24:00) rings.
- **Live activity spotlight** — Highlights the active block with a cream outline, dims inactive blocks, and tints the second hand to match the current activity.
- **Midnight-safe time math** — Handles blocks that span across midnight (such as Sleep from `22:00` to `06:00`) cleanly.
- **Dynamic arc sizing** — Shorter blocks automatically adjust stroke width and label size so rounded caps stay inside their time boundaries.
- **Digital readout** — Displays the current time (tabular numerals), active activity name, and end time.
- **Dev-mode time preview** — When running `npm run dev`, a time picker lets you preview any minute of the day on the dial.
- **Continuous schedule tests** — Vitest verifies the schedule totals exactly 24 hours (1440 minutes), each half-day dial totals 720 minutes, and midnight boundaries resolve correctly.

## Architecture

```mermaid
flowchart LR
    S["src/schedule.ts<br/>24h Activity List"] --> T["src/time.ts<br/>toMinutes · duration<br/>activityAt · dialSegments"]
    A["src/App.tsx<br/>Live Clock &amp; Dev Preview"] --> T
    A --> D["src/ClockDial.tsx<br/>SVG AM/PM Dial Renderer"]
    T --> D
    C["src/styles.css<br/>Dark Theme &amp; Layout"] --> A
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
    ├── App.tsx                    # Live timer, active block readout, dev preview
    ├── ClockDial.tsx              # SVG dial, rounded arcs, curved labels, hands
    ├── schedule.ts                # Customizable 24-hour activity schedule
    ├── time.ts                    # Time conversion, midnight math, dial slicing
    ├── time.test.ts               # Vitest unit tests
    └── styles.css                 # Dark espresso/cream palette and responsive layout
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

Open the local URL shown by Vite. While in dev mode, use the **Preview time** input next to the clock to inspect any time on the AM or PM dial.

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
