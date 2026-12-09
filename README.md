# דינו־דפוסים (Dino Patterns)

A Hebrew pattern-and-sequence learning game for young children (kindergarten to grade 2), themed on real dinosaurs.

## What it does
- Rounds of 10 puzzles, read aloud in Hebrew (uses the device's Hebrew text-to-speech voice when one exists)
- 7 adaptive levels: AB repeats, longer patterns, missing-in-the-middle, shape + colour, growing/shrinking, number sequences, footprint rotations and find-the-mistake
- Up a level after 3 first-try answers in a row; a hint after a second wrong try; down a level after 2 puzzles in a row not solved first try
- Every 10 solved puzzles an egg hatches a new species into the Dino-dex (12 in all), and the child can give each one a nickname
- Parent area behind a multiplication question: level control, first-try % per level, the last 7 days, voice/sound switches, reset
- Progress is saved on the device (localStorage)

## Tech
Plain HTML, CSS and JavaScript, built with Vite. No framework, no backend, no images: every dinosaur is inline SVG.

- `npm install`
- `npm run dev` to run locally
- `npm run build` for a static build in `dist/`

## Files
- `index.html` – page shell, right-to-left Hebrew
- `src/main.js` – all game logic, puzzle generators, drawings and screens
- `src/style.css` – styles
- `public/` – app icon and manifest, so it can be added to a phone or tablet home screen
