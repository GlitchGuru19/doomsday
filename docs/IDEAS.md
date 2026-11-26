# Ideas and Future Roadmap

This project started as a countdown and became a 21-day Marvel catch-up planner. This page keeps future ideas separate from features that already work.

## Already implemented

### Two story presets

- **Movies + Series**: the fuller story journey.
- **Movies Only**: a faster route for people who cannot watch every series.

### Tickable watch checklist

Every watch item can be marked watched or unwatched. Progress stays in browser storage, even after refreshing or reopening the app.

### Next-up focus

The first uncompleted item is highlighted as **NEXT UP**, making the checklist feel more like a guided marathon.

### Custom poster checklists

Users can upload multiple posters in their preferred order. Each poster becomes a checklist entry that can be renamed, reordered, ticked, and removed.

### Separate saved progress

The Movies + Series, Movies Only, and custom lists keep independent progress.

## Good ideas to build later

### 1. 21-day pacing planner

Turn the checklist into a daily schedule. Show:

- Number of items left
- Daily target for the remaining days
- Estimated catch-up time
- A warning if the current pace is too slow

This is the strongest next feature because 21 days is the reason the project exists.

### 2. Runtime estimates

Add approximate runtimes for movies and episodes. For series, show total season length or an estimated “story recap equivalent.” Then calculate:

- Total marathon time
- Hours remaining
- Recommended viewing time per day

### 3. Rich movie metadata

Add optional details such as:

- Release year
- Runtime
- MCU phase
- Story year
- Main characters
- Importance to Doomsday
- “Essential,” “Recommended,” or “Optional” labels

This could help users make informed choices if they need to trim the list.

### 4. Series recap mode

Series can appear in the checklist with options:

- **Watch normally**
- **Watch a recap**
- **Skippable**

A series would count as completed without requiring every episode. Users could paste or search for trusted recap links instead of the app hosting video.

### 5. Drag-and-drop ordering

The app already has up/down buttons. Drag-and-drop would make custom lists faster on touch screens and desktops.

The arrow controls should remain as an accessible fallback.

### 6. Personal timeline labels

Allow users to choose between:

- Story order
- Release order
- Custom order

This helps explain the difference between the supplied Doomsday-informed order and ordinary MCU release history.

### 7. Shareable challenge progress

Generate a shareable image or text summary such as:

```text
Doomsday Challenge
12 / 36 watched
Next: Avengers: Infinity War
```

This could be downloaded or copied without requiring accounts.

### 8. Better preset completion

Let users mark preset items as:

- Watched
- Watched with recap
- Skipped
- Not watched

This is more useful than a two-state checkbox and preserves the reason behind the choice.

### 9. Smart catch-up mode

If a user is already behind, suggest a priority order:

1. Required for Doomsday story context
2. Helpful character setup
3. Optional lore
4. Alternate timelines

This should never pretend a complex MCU timeline has one perfect solution.

### 10. Poster intelligence

For a later, optional backend or browser feature, uploaded images could use OCR or image recognition to suggest titles. It should:

- Produce suggestions, not automatic facts
- Let the user confirm every result
- Respect user privacy
- Work only if the feature is explicitly enabled

Image recognition is unreliable for fan art, international posters, and dark or stylized artwork.

## Recommended order

For the fastest useful MVP, I recommend this sequence:

1. 21-day pacing planner
2. Runtime estimates
3. Series recap mode
4. Drag-and-drop custom ordering
5. Shareable progress

The pacing planner is especially valuable because it turns the countdown from a visual timer into a day-by-day challenge.

## One imagination idea: “Doomsday Route Simulator”

Let users answer a few quick questions:

- How many days remain?
- How many hours can they watch daily?
- Are series included?
- Should alternate universes be skipped?

The app could then generate a personalized route, such as:

- Essential route
- Balanced route
- Maximum story route

It could clearly show what was removed, why it was removed, and what context that person may miss. This turns the preset system into a real personal planning tool while keeping the user in control.