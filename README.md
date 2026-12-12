[![Smoke tests](https://github.com/Vaishnav1828/zombie-survival-6-waves/actions/workflows/ci.yml/badge.svg)](https://github.com/Vaishnav1828/zombie-survival-6-waves/actions/workflows/ci.yml)

# AFTERDARK — Zombie Survival: 6 Waves (3D)

A realistic, real-time **3D** zombie survival game that runs in the browser. It was built for the **GAME-GD1 Wave Survival Game** assignment. You fight through six escalating waves on a rain-soaked city intersection at night. Grab timed supply drops before their flare burns out, and decide when to fight and when to run.

**Zero cost, zero assets.** The only library is [Three.js](https://threejs.org) (MIT licence, free). Every texture, building, car, character, animation, particle effect and sound is **generated in code** when the page loads. There are no image, model or audio files, no paid services and no network requests.

## Play

- **Online / phone:** <https://vaishnav1828.github.io/zombie-survival-6-waves/>
- **Locally:** open `index.html` in a current desktop browser (works straight from disk), or serve the folder:

```bash
python -m http.server 8000   # then visit http://localhost:8000
```

## Controls

| Action | Control |
|---|---|
| Move | `W A S D` or arrow keys; on mobile, drag the left virtual joystick |
| Aim | Mouse (red laser sight shows the line of fire) |
| Fire | Left mouse button or `Space`; on mobile, hold **FIRE** for auto-aim |
| Pause / resume | `P` (also pauses automatically if you switch tabs) |
| Restart after game over / victory | `R` or the on-screen button |
| Sound / graphics quality | Buttons in the top-right (`Graphics: LOW` is for phones and older laptops) |

## What's in the 3D remake

**World**
- City intersection with brick and concrete buildings. Windows are lit, boarded or broken, and have normal-mapped facades.
- Wet asphalt with cracks, repair patches, puddles that reflect street lamps, worn lane paint, crosswalks, manholes and skid marks.
- Wrecked and burnt cars, a police cruiser with a working red/blue light bar, concrete barriers, a sandbag checkpoint, rubble, litter and a quarantine sign.
- Rain, drifting ground fog, burning barrels with flickering light, embers and smoke, and a flickering street lamp.

**Lighting and camera**
- Physically based materials, soft shadows, and a weapon-mounted flashlight that casts shadows.
- Muzzle-flash lighting, ACES tone mapping, bloom, film grain, vignette, and a damage/low-health screen effect.
- When you win, the scene fades to sunrise.

**Characters**
- Jointed humanoid rigs with procedural animation: shambling, limping and reaching zombies with individual gaits.
- A bloated, glowing **Spitter** that rears back before it throws acid.
- An armed survivor with three visible weapons and recoil.
- Ragdoll-style death falls, blood sprays and blood that stays on the street.

**Feel**
- Bullet tracers, ejected shell casings, sparks when shots hit cover, and acid splashes that sizzle.
- Camera shake, floating score popups, and an off-screen arrow pointing to the supply drop.

**Sound**
- Synthesized gunshots for each weapon, with a street echo. Zombie groans are positioned in stereo.
- Spitter retches, flesh hits, rain and wind ambience, and a heartbeat at low health.

## Gameplay

- **Timed supply drops:** a crate lands with a red flare and a light beam. You have 10 seconds to reach it for a temporary **shotgun, SMG or rifle** with limited ammo and limited weapon time.
- **Escape phase:** when the weapon expires or runs dry, survive unarmed until the next drop.
- **Two enemy classes:** *chasers* walk straight at you and claw at close range. *Spitters* keep their distance, strafe and lob acid.
- **Six-wave run:** enemy count, speed, health and spitter mix are calculated from the wave number.
- **Score and rank:** chaser 100, spitter 150, weapon pickup 50, wave clear 500. Ranks are S/A/B/C/D.
- **Persistence:** your personal best is saved in `localStorage`.

## Assignment requirement map

| Requirement | Implementation |
|---|---|
| Player movement and attack | `update()` movement and aiming, `fire()` in `src/game.js`; rig and animation in `src/actors.js` |
| At least two distinct enemy behaviours | Chaser pursue/claw AI and Spitter keep-distance/strafe/projectile AI in `update()` |
| Algorithmic increasing wave difficulty | `wavePlan(n)` calculates count, speed, ranged quota, health and spawn gap |
| Explicit game-state machine | `State` object: `MENU`, `PLAYING`, `PAUSED`, `GAME_OVER`, `VICTORY` |
| Correct pause/resume | `update()` exits unless the state is `PLAYING`; visual time is frozen while paused |
| Object pooling | `enemyPool`, `bulletPool`, `particlePool`, `obtain()`, `release()`; zombie models, tracers and acid globs are reused with their pooled objects |
| Persistent data | guarded `localStorage` read/write for best score, sound and graphics settings |
| Sound effects | Procedural Web Audio in `src/audio.js` |
| Score/rank and restart | `finish()`, `getRank()`, `beginGame()` |

## Project structure

```
index.html            page, HUD, overlay, touch controls
src/game.js           state machine, gameplay, pools, camera, HUD, main loop
src/world.js          city, props, lights, rain, fog, fire
src/actors.js         humanoid rig, zombies, soldier, procedural animation
src/textures.js       canvas-painted textures (asphalt, brick, skin, cloth, blood…)
src/fx.js             GPU particle layers, blood/acid decals
src/audio.js          synthesized sound effects and ambience
dist/afterdark.js     bundled build that index.html loads (committed so the game runs without a build step)
tests/smoke-test.js   dependency-free checks
```

## Develop

Node.js 18+ is needed only for development:

```bash
npm install        # three + esbuild (dev only)
npm run build      # bundles src/ into dist/afterdark.js
npm test           # smoke tests
```

The smoke tests check that every module and the bundle parse, and that the page references valid IDs. They confirm there are no remote URLs or asset files, that the state machine and pause guard exist, and that `wavePlan()` gives 5, 9, 13, 17, 21 and 25 zombies with rising speed and health. They also check the pools, the enemy classes, audio, persistence, responsive styles and touch controls. GitHub Actions rebuilds the bundle, checks that it matches the committed `dist/`, and runs the tests on every push and pull request.

## Performance notes

- **HIGH** quality uses 4× MSAA, 2048 px moon shadows, flashlight shadows, all lamp lights and heavier rain.
- **LOW** quality is picked automatically on touch devices and narrow screens. It halves these and skips the extra lights.
- You can switch between them at any time with the top-right button.

## Licence

Game code: MIT. Three.js: MIT (© 2010-2024 three.js authors); its licence notice is kept at the end of `dist/afterdark.js`.
