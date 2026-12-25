Campfire Survival

The original single-file `campfire-survival.html` has been split into modular CSS and JavaScript files so each system can be edited independently.

## Running Locally
- **Zero-setup:** Double-click `index.html` in your browser (uses standard `<script>` tags, so it works over `file://` with no CORS issues).
- **Static hosting / GitHub Pages:** Upload the entire folder as-is.

## File Load Order
Scripts in `index.html` load in dependency order:
1. `js/config.js` — Data tables (biomes, riddles, towers, weapons, mobs, classes)
2. `js/audio.js` — Web Audio SFX & TTS
3. `js/state.js` — Shared `state` object & stat formulas
4. `js/progression.js` — XP, leveling, Level 10 class promotion & `Q` skills
5. `js/ui-helpers.js` — Toasts, chat log, tower SVGs
6. `js/scene.js` — Three.js scene, camera, lights, ground & campfire
7. `js/models.js` — 3D meshes & walk animations
8. `js/world.js` — Gem shrines, hidden keys, trees & chests
9. `js/effects.js` — Drops, particles, beams, projectiles & damage numbers
10. `js/combat.js` — Attack, jump & pick-up logic
11. `js/towers.js` — Tower placement, inspector & grouping (`G1`–`G3`)
12. `js/menus.js` — Build dock, riddles, arsenal & lobby customization
13. `js/multiplayer.js` — PeerJS 2P Host/Joiner sync
14. `js/input.js` — Keyboard, mouse & mobile touch controls
15. `js/events.js` — DOM button wiring & `startGame()`
16. `js/hud.js` — HUD, minimap, floating HP bars & endgame modal
17. `js/main.js` — Simulation loop, wave spawning & `window.onload`
