This project is a finished, working Hebrew children's game called "דינו־דפוסים" (Dino Patterns). It is plain HTML/CSS/JavaScript built with Vite. Keep it working exactly as it is now.

Rules:
- Do not redesign the screens, colours, drawings, puzzle logic, levels or Hebrew text.
- Keep the right-to-left layout and the Varela Round font.
- It must work well on both a tablet and a phone, in portrait and landscape.

Next step (only when I ask): save each player's progress to a Base44 entity so it syncs across devices. The whole progress object is the `S` state in src/main.js (saved today by the `save()` function to localStorage); store it as one record per logged-in user, load it on start, and keep localStorage as the offline fallback.
