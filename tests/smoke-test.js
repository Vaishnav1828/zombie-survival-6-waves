"use strict";
// Dependency-free smoke tests: `npm test` (Node 18+).
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const html = read("index.html");
const css = read("src/style.css");
const modules = ["game.js", "world.js", "actors.js", "fx.js", "audio.js", "textures.js"];
const src = Object.fromEntries(modules.map(m => [m, read("src/" + m)]));
const game = src["game.js"];
const all = Object.values(src).join("\n");

// 1. every ES module parses
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "afterdark-"));
for (const m of modules) {
  const file = path.join(tmp, m.replace(/\.js$/, ".mjs"));
  fs.writeFileSync(file, src[m]);
  execFileSync(process.execPath, ["--check", file]);
}
console.log("✓ All " + modules.length + " source modules parse");

// 2. the shipped bundle exists and is a classic script (works from file:// too)
assert.ok(fs.existsSync(path.join(root, "dist/afterdark.js")), "Run `npm run build` to create dist/afterdark.js");
new vm.Script(read("dist/afterdark.js"), { filename: "dist/afterdark.js" });
assert.ok(html.includes('src="dist/afterdark.js"') && html.includes('href="src/style.css"'), "index.html must load the bundle and stylesheet");
assert.ok(!/<script[^>]+type="module"/.test(html), "index.html should use the classic bundle so it opens without a server");
console.log("✓ Bundle parses and index.html loads it");

// 3. no network requests or external assets at runtime
assert.ok(!/https?:\/\//.test(all.replace(/\/\/.*$/gm, "")), "Source must not reference remote URLs");
assert.ok(!/\.(png|jpe?g|gif|mp3|ogg|wav|glb|gltf|fbx)["']/i.test(all), "Source must not load asset files — everything is procedural");
console.log("✓ No remote URLs or external asset files");

// 4. every $("id") lookup exists in the page
const requiredIds = [...game.matchAll(/\$\("([^"]+)"\)/g)].map(match => match[1]);
const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
for (const id of requiredIds) assert.ok(htmlIds.has(id), "Game references missing HTML id: " + id);
console.log("✓ Game UI selectors exist in index.html (" + requiredIds.length + " ids)");

// 5. state machine
for (const state of ["MENU", "PLAYING", "PAUSED", "GAME_OVER", "VICTORY"]) {
  assert.ok(game.includes(state + ':"' + state + '"'), "Missing game state: " + state);
}
assert.ok(game.includes("if(state!==State.PLAYING)return;"), "Simulation must stop outside PLAYING state");
console.log("✓ Explicit game states and pause guard exist");

// 6. algorithmic waves
const waveLine = game.split("\n").find(line => line.includes("function wavePlan(n)"));
assert.ok(waveLine, "wavePlan(n) is missing");
const fnText = waveLine.slice(waveLine.indexOf("function wavePlan"), waveLine.lastIndexOf("}") + 1);
const wavePlan = vm.runInNewContext("(" + fnText + ")");
const plans = [1, 2, 3, 4, 5, 6].map(wavePlan);
assert.deepEqual(plans.map(plan => plan.count), [5, 9, 13, 17, 21, 25]);
for (let i = 1; i < plans.length; i++) {
  assert.ok(plans[i].speed > plans[i - 1].speed, "Enemy speed should increase by wave");
  assert.ok(plans[i].health >= plans[i - 1].health, "Enemy health should not decrease by wave");
}
assert.equal(plans[0].ranged, 0);
assert.ok(plans[2].ranged > 0, "Ranged enemies should be introduced by wave 3");
console.log("✓ Six-wave plan scales count, speed, health, and ranged mix");

// 7. pools and enemy classes
for (const pool of ["enemyPool", "bulletPool", "particlePool"]) assert.ok(game.includes(pool), "Missing object pool: " + pool);
assert.ok(game.includes("function obtain(pool, factory)") && game.includes("function release(list, obj, pool)"), "Pool helpers missing");
assert.ok(game.includes('e.type === "chaser"') && game.includes('e.type === "ranged"'), "Expected distinct zombie classes");
console.log("✓ Enemy classes and reusable object pools are present");

// 8. audio, persistence, responsive layout, touch input
assert.ok(src["audio.js"].includes("AudioContext") && game.includes("function sfx(kind"), "Procedural audio system is missing");
assert.ok(game.includes('localStorage.setItem("afterdarkBest"'), "Persistent best score write is missing");
assert.ok(css.includes("@media(max-width:740px)"), "Responsive layout rules are missing");
assert.ok(html.includes('id="movePad"') && html.includes('id="fireTouch"'), "Mobile joystick / fire markup is missing");
assert.ok(game.includes("touchMove.x") && game.includes("mobileAutoFire"), "Mobile touch input is not wired into the game loop");
console.log("✓ Audio, persistent score, responsive styles and touch controls are present");

// 9. v3 gameplay systems
for (const type of ["chaser", "ranged", "runner", "brute", "boss"]) assert.ok(new RegExp("\\b" + type + ": \\{").test(game), "Missing enemy class tuning: " + type);
for (const fn of ["function shove()", "function throwGrenade()", "function explode(", "function dropMedkit(", "function addScore(", "function drawRadar()", "function pollPad()", "function bossSlam()"]) assert.ok(game.includes(fn), "Missing gameplay system: " + fn);
assert.ok(game.includes("intermission") && game.includes("pressed.roll"), "Wave intermission / dodge roll missing");
for (const id of ["radar", "bossBar", "staminaBar", "grenades", "combo", "rollTouch", "nadeTouch", "settings", "volume"]) assert.ok(htmlIds.has(id), "Missing v3 UI element: " + id);
console.log("✓ Runner, brute and boss classes, roll, shove, grenades, medkits, combos, radar, gamepad and settings are present");

// 10. 3D renderer
assert.ok(game.includes("new THREE.WebGLRenderer") && game.includes("EffectComposer"), "3D renderer / post-processing missing");
console.log("✓ Three.js renderer with post-processing is wired");

console.log("\nAll smoke tests passed.");
