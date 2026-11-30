# GTA VI - Shymkent Menu

Unhinged GTA 6 style pause/menu screen but the city is **Shymkent, Kazakhstan**.

## Features

- Main menu screen matching the GTA VI vibe (blurred bg, VI logo, side nav, chapter panel)
- Click **Map** → full interactive map of Shymkent powered by **OpenFreeMap** (vector tiles) + MapLibre GL
- 2D / 3D toggle (pitch)
- Zoom / pan with UI sound effects (procedural, no stolen Rockstar audio)
- Player marker + city POIs + destination marker
- Drop your own markers
- Brief tab with mission text
- Progress tab with category cards
- Keyboard: `B`/`Esc` back, `T` recenter, `R` 2D/3D toggle

## How to run locally

Just open `index.html` in a modern browser  
(or use any static server: `npx serve .`)

## Deploy on Render

1. Create a new **Static Site** on Render
2. Connect this repo (or upload the zip)
3. Build command: leave empty
4. Publish directory: `.` (root)
5. Deploy

No backend needed. Pure static HTML/CSS/JS.

## Tech

- MapLibre GL JS
- OpenFreeMap dark style (`https://tiles.openfreemap.org/styles/dark`)
- Web Audio API for clicks / zoom / transitions
- Vanilla JS

Made for the culture. Stay dangerous.
