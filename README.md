# Shymkent — GTA-inspired city menu

A static website prototype inspired by the supplied GTA VI menu/map references. It uses OpenFreeMap vector tiles with MapLibre GL JS, a custom 2D/3D map toggle, pause-menu navigation, Brief and Progress screens, photographic category frames, and original Web Audio API interface tones.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static web server (recommended):

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Deploy to Render

1. Create a GitHub repository and upload the contents of this folder.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Set **Build Command** to blank and **Publish Directory** to `.`.
4. Deploy. `render.yaml` is included as a Blueprint alternative.

## Notes

- Map data/tiles are provided by OpenFreeMap and OpenStreetMap contributors; attribution is shown on the map.
- Building extrusion depends on building-height attributes available in OpenStreetMap data. Some buildings may be absent or have estimated/default heights.
- Search examples use approximate coordinates for a few known Shymkent places; this is a prototype, not a geocoding service.
- Interface sounds are synthesized originals; no GTA game audio is included.
- Progress photographs are loaded from Unsplash and require an internet connection.
- This is an unofficial fan-made prototype and is not affiliated with Rockstar Games.
