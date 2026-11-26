# Avengers: Doomsday Countdown — Project Overview

This project is a small website for a 21-day Marvel catch-up challenge before Avengers: Doomsday. It is not a streaming website and does not download or play movies. It helps a person choose what to watch, in the order that makes the MCU story easier to understand, and mark entries as complete.

## What the website does today

- Counts down to the configured Doomsday date and time.
- Provides a **Movies + Series** watch order.
- Provides a **Movies Only** order for people with less time.
- Lets users tick off watched entries and highlights the next item.
- Shows how much of the chosen list is complete.
- Lets users upload ordered poster photos as a personal checklist.
- Saves the selected list, progress, theme, countdown date, and uploads in browser storage.
- Works on desktop and mobile with one shared navigation system.

## Project in one sentence

A React and CSS countdown experience that turns the supplied Marvel watch order into a usable, persistent checklist.

## Tech stack

| Technology | Why it is used |
|---|---|
| React 18 | Builds the screens and interactive checklist. |
| JavaScript | Application logic and browser data handling. |
| Vite | Fast development server and production builds. |
| Plain CSS | Layout, themes, cards, navigation, and responsive behavior. |
| localStorage | Saves settings and progress without needing a database. |

There is no backend, account system, API key, or remote database in the current version.

## Main experience

1. Open the countdown.
2. Open **Movies**.
3. Choose **Movies + Series**, **Movies Only**, or upload a personal order.
4. Tick entries after watching them.
5. Switch back to the countdown and see the remaining progress.

## For Flutter developers

Flutter and React share several ideas: state describes what the UI should show, widgets/components are composed together, and state changes cause a rebuild. The closest React equivalents are:

| Flutter | This React app |
|---|---|
| `StatefulWidget` | `useState` |
| `initState` | Lazy state initializer or `useEffect` |
| `didUpdateWidget` | `useEffect` dependency array |
| Widget tree | JSX component tree |
| `setState()` | The setter returned by `useState` |
| `pubspec.yaml` | `package.json` |
| `SharedPreferences` | `localStorage` |

One difference: React components normally receive state and update functions as props, while Flutter may use providers, BLoCs, or inherited widgets for shared state.

## Run

```bash
pnpm install
pnpm dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
pnpm build
pnpm preview
```

## Notes

- Default target: `2026-12-18T00:00:00-05:00` (midnight US Eastern). For Lusaka local midnight use `2026-12-18T00:00:00+02:00` in Settings.
- Uploaded photos are center-cropped to 256px and stored as compressed JPEG data URLs so many fit in localStorage.
- Choose the `Movies + Series` or `Movies Only` preset for the Doomsday story watch order.
- Checklist progress is saved separately for each preset and for custom poster uploads.
- Uploaded posters are center-cropped and stored as compressed JPEG data URLs.
