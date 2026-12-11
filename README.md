# 3D Robot

**[▶ Play it live](https://shuruhatik.github.io/robot-3d-project/)**

An interactive 3D robot built with [Three.js](https://threejs.org/) — no build step, just open `index.html`.

## Features

- Articulated robot made of separate parts (head, torso, arms, legs) with real joints
- Virtual joystick + keyboard movement, sprint, physics jump, vault and climb
- Parkour course (stairs, box climb, vault walls, sprint hops) and a minimap
- Skin customizer: colors, outfits, presets, and skins saved in `localStorage`
- Egyptian street-dance (mahraganat) choreography synced to a song's detected beat
- Synthesized sound effects (Web Audio) and click-to-inspect part descriptions

## Run

```bash
python3 -m http.server 8765
```

Then open <http://localhost:8765>. (Serving over HTTP is needed for beat detection; the page also opens directly from the file.)

## Controls

| Input | Action |
|---|---|
| Joystick / `WASD` / arrows | Move |
| `Shift` | Sprint (sprint into a wall to vault/climb) |
| `Space` | Jump |
| `E` / `R` / `T` | Wave / Dance / Spin |
| `M` | Mute |
| `F` | Fullscreen |
| Mouse | Drag = orbit, wheel = zoom, click = inspect a part |

## Dance song

The song is not included. Put your own audio file next to `index.html` as `dance.mp3` (or pick a file in the Customize panel). The robot dances for the song's full length, locked to its detected tempo.

## Team

- محمد عبدالكريم محمد عباس — 2421052
- محمد عبدالله علي حسن — 2421059
- محمد عمر محمد — 2421071
- محمد فتحي مصطفي — 2421080
- محمد عثمان محمد عثمان — 2421061

## Credits

Built with [Three.js](https://threejs.org/) r128 (MIT).
