# Tower of Hanzi 3D — Modular Project

Split into **Frequently Changed (`content/`)** and **Unchanged (`engine/`)** files:
- `content/levels.js` — All 24 Chinese Hanzi tiers, words, pinyin, NPC hints, and palettes.
- `content/magics.js` — 6 Radical Magic powers & radical mappings.
- `content/icons.js` — Inline SVG illustrations for Journal cards & Rune Consoles.
- `engine/styles.css` — Cel-shaded UI, leather Journal book & wax seal animations.
- `engine/audio.js` — Synthesized Web Audio FX, `language.mp3` BGM loop & Chinese Web Speech API.
- `engine/game-engine.js` — Three.js 3D world, movement/jump physics, click-to-walk marker, joystick, hazards, NPCs, Journal & save system.
- `index.html` — Clean HTML entry point.

## Background Music
Place your `language.mp3` file in this root folder (next to `index.html`). It will automatically loop on your first click or key press and obeys the top-right mute button.
