# Getting Started

This guide is written for someone opening the project for the first time, including a friend coming from Flutter or another framework.

## Before running it

Install:

- Node.js 18 or newer
- pnpm

Check the tools:

```bash
node --version
pnpm --version
```

If pnpm is not installed, enable or install it for your Node.js setup, then return to the project folder.

## Install and run

```bash
pnpm install
pnpm dev
```

Vite prints a local address, usually:

```text
http://localhost:5173
```

Open that address in a browser. Changes in `src` normally appear after a quick refresh or Vite hot reload.

## Build

Create a production build:

```bash
pnpm build
```

The result goes into `dist/`. Preview it with:

```bash
pnpm preview
```

## Project entry points

- `index.html` is the browser page template.
- `src/main.jsx` starts React and renders `App`.
- `src/App.jsx` owns the main screen and shared state.
- `src/components/` contains the three main screens and their CSS.
- `src/utils/` contains time calculations and preset watch lists.

## Useful first changes

| If you want to change | Start here |
|---|---|
| Countdown date | `src/utils/time.js` or Settings |
| Bottom/top navigation | `src/App.jsx` and `src/index.css` |
| Movie checklist | `src/components/Faces.jsx` |
| Movie preset names/order | `src/utils/watchOrder.js` |
| Countdown cards | `src/components/Countdown.jsx` |
| Colors and light/dark variables | `src/index.css` |

## Browser storage

The app stores progress in `localStorage`, not in an account or server. Clearing browser data removes saved settings and checklist progress.

Main keys currently include:

- `doomsday.targetDate`
- `doomsday.watchLists`
- `doomsday.preset`
- `doomsday.darkMode`

Uploaded poster images are compressed JPEG data URLs, so a large number of big uploads can eventually fill browser storage. The app reports storage errors when this happens.
