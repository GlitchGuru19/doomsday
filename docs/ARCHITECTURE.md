# Architecture

This document explains how the current app is assembled. It is a medium-sized React app by design: there is enough structure to stay organized, but no backend or framework-heavy setup.

## Screen flow

```text
main.jsx
  └── App.jsx
       ├── Countdown.jsx
       ├── Faces.jsx
       └── Settings.jsx
```

`App.jsx` decides which screen is visible using the `screen` state value. The same state also controls desktop and mobile navigation.

## State ownership

`App.jsx` owns the shared application state:

- Countdown target date
- Active preset
- Full watch lists
- Custom poster list
- Dark/light theme
- Storage error message
- Active screen

The individual components receive state and setter functions as props.

### A useful mental model

Think of `App.jsx` as the home screen model or app provider. When a checklist item changes:

1. `Faces.jsx` calls its provided `setFaces` function.
2. `App.jsx` updates the correct list inside `watchLists`.
3. React calculates the new UI.
4. The persistence effect writes the updated data to `localStorage`.

## Preset system

`src/utils/watchOrder.js` contains the story watch order supplied for this project.

It provides:

- `createFullPreset()` — every MCU movie, series, special, and alternate entry from the source list.
- `createMoviesOnly()` — entries whose type is `Movie`.
- `WATCH_ORDER` — the full internal ordered source array.

Each entry contains:

```js
{
  id,
  name,
  type,
  year,
  phase,
  watched
}
```

## Separate watch lists

Three lists are stored in one object:

```js
{
  full: [/* Movies + Series */],
  movies: [/* Movies Only */],
  custom: [/* Uploaded checklist */]
}
```

Keeping them separate means ticking a movie in one preset does not accidentally mark it in another preset.

## Local persistence

Two React effects handle persistence:

- The target date is saved when it changes.
- The theme is applied to `<body>` and saved when it changes.
- The watch lists and selected preset are saved whenever the checklist changes.

The app is local-first. If storage is unavailable or full, it shows a friendly error instead of silently losing feedback.

## Image handling

Uploaded images go through `FileReader` and `Image` APIs in `Faces.jsx`:

1. Read the file as a browser data URL.
2. Load it into an image element.
3. Center-crop the image.
4. Draw a compressed 512-pixel square onto a canvas.
5. Save that compressed JPEG string in the custom watch list.

The image is not sent anywhere; it stays in the current browser.

## Styling

The app uses plain CSS rather than a component or CSS-in-JS library.

- Global variables and navigation live in `src/index.css`.
- Each screen has its own CSS file.
- Shared `.btn` styles also live in `src/index.css`.
- Responsive behavior is written with CSS media queries.

Theme colors are CSS variables, so switching dark/light mode changes the appearance broadly without separate style trees.
