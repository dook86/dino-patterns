# דינו־דפוסים (Dino Patterns) — v2

A Hebrew pattern-and-sequence learning game for young children (kindergarten to grade 2), themed on real dinosaurs.

## What it does
- Rounds of 10 puzzles, read aloud in Hebrew (uses the device's Hebrew text-to-speech voice when one exists)
- 10 adaptive levels:
  1–7: AB repeats, longer patterns, missing-in-the-middle, shape + colour, growing/shrinking, number sequences, footprint rotations and find-the-mistake
  8. Smart shapes: 3×3 tables, "A is to B as C is to ?", odd one out, a dot jumping around corners, footprints with 4 choices
  9. Footprints and tables: footprints that turn and change colour, Latin-square and counting tables, shapes with one more corner each time, a dot moving round 8 points, counting odd-one-out
  10. Pattern champion: two dots moving opposite ways, double-change analogies, two interleaved number sequences, growing steps (+1, +2, +3…), three-colour footprints, footprint odd-one-out
- Number puzzles never offer a wrong answer that is already showing in the row
- Up a level after 3 first-try answers in a row; a hint after a second wrong try; down a level after 2 puzzles in a row not solved first try
- Every 10 solved puzzles an egg hatches a new species into the Dino-dex (20 in all), and the child can give each one a nickname
- Parent area behind a multiplication question: level control, first-try % per level, the last 7 days, voice/sound switches, reset
- Players: a "who's playing?" screen with one profile per child (אדם, בן), each with its own level and Dino-dex, on the same device. Add or delete players in the parent area.
- Progress is saved on the device (localStorage, key `dino-patterns-players-v1`). The parent area can set a player's level and number of hatched dinosaurs, to restore progress after a move.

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
