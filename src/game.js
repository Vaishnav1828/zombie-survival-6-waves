// AFTERDARK — Zombie Survival: 6 Waves (3D edition)
// Gameplay, state machine, pools and rendering loop.
"use strict";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { buildWorld, ARENA } from "./world.js";
import { createActorMaterials, buildZombie, buildSoldier, animateZombie, animateDeath, animateSoldier, resetPose } from "./actors.js";
import { ParticleLayer, DecalPool } from "./fx.js";
import { createAudio } from "./audio.js";
import * as T from "./textures.js";

const $ = id => document.getElementById(id);
const canvas = $("game"), arenaEl = $("arena");
const overlay = $("overlay"), titleEl = $("title"), messageEl = $("message"), startBtn = $("start"), toast = $("toast");
const State = Object.freeze({ MENU:"MENU", PLAYING:"PLAYING", PAUSED:"PAUSED", GAME_OVER:"GAME_OVER", VICTORY:"VICTORY" });

// ---------- persistence ----------
function safeRead(key, fallback) { try { const n = Number(localStorage.getItem(key)); return localStorage.getItem(key) !== null && Number.isFinite(n) && n >= 0 ? n : fallback; } catch (_) { return fallback; } }
function safeReadStr(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (_) { return fallback; } }
function safeWrite(key, value) { try { localStorage.setItem(key, String(value)); } catch (_) {} }

// ---------- quality ----------
const coarse = window.matchMedia && matchMedia("(pointer:coarse)").matches;
const savedQuality = safeReadStr("afterdarkQuality", null);
const Q = { low: savedQuality ? savedQuality === "LOW" : (coarse || window.innerWidth < 760) };
$("qualityToggle").textContent = "◐ Graphics: " + (Q.low ? "LOW" : "HIGH");
$("qualityToggle").addEventListener("click", () => { safeWrite("afterdarkQuality", Q.low ? "HIGH" : "LOW"); location.reload(); });

// ---------- renderer ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
} catch (err) {
  $("title").innerHTML = "WEBGL<br><span>UNAVAILABLE.</span>";
  $("message").textContent = "This browser could not start 3D graphics. Enable hardware acceleration or try a current Chrome, Edge, Firefox or Safari.";
  startBtn.disabled = true;
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.low ? 1.3 : 1.5));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const NIGHT_FOG = new THREE.Color(0x0c121b), DAWN_FOG = new THREE.Color(0x6b5a5e);
scene.background = NIGHT_FOG.clone();
scene.fog = new THREE.FogExp2(NIGHT_FOG.clone(), 0.026);
const camera = new THREE.PerspectiveCamera(45, 16 / 10, 0.5, 220);
camera.position.set(0, 20, 34);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0x51648a, 0x16130f, 0.65); scene.add(hemi);
const moon = new THREE.DirectionalLight(0x9fb6e6, 1.0);
moon.castShadow = true; moon.shadow.mapSize.set(Q.low ? 1024 : 2048, Q.low ? 1024 : 2048);
Object.assign(moon.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.03;
scene.add(moon, moon.target);
const flashlight = new THREE.SpotLight(0xfff1d8, 0, 30, 0.46, 0.55, 2);
flashlight.castShadow = !Q.low; flashlight.shadow.mapSize.set(1024, 1024); flashlight.shadow.bias = -0.0004; flashlight.shadow.camera.near = 0.3; flashlight.shadow.camera.far = 34;
scene.add(flashlight, flashlight.target);
const muzzleLight = new THREE.PointLight(0xffb366, 0, 14, 1.8); scene.add(muzzleLight);
const beaconLight = new THREE.PointLight(0xff5528, 0, 13, 1.6); scene.add(beaconLight);

const world = buildWorld(scene, renderer, Q);

// ---------- post-processing ----------
const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: Q.low ? 0 : 4 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), Q.low ? 0.5 : 0.7, 0.55, 0.92);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uDamage: { value: 0 }, uLow: { value: 0 }, uDawn: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uDamage, uLow, uDawn; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 d=vUv-0.5; float r2=dot(d,d); float ca=0.0012+uDamage*0.006;
      vec3 col=vec3(texture2D(tDiffuse,vUv+d*ca).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-d*ca).b);
      float lum=dot(col,vec3(0.299,0.587,0.114));
      col=mix(col, vec3(lum), uLow*0.65);
      col=mix(col, col*vec3(1.04,1.0,0.95)+vec3(0.0,0.004,0.012), 0.6);
      col=mix(col, col*vec3(1.12,1.0,0.88), uDawn);
      float vig=smoothstep(0.62,0.12,r2); col*=mix(0.42,1.0,vig);
      float pulse=uLow*(0.55+0.45*sin(uTime*7.0));
      col=mix(col, vec3(0.42,0.0,0.0), (1.0-vig)*clamp(uDamage*0.9+pulse*0.45,0.0,0.85));
      col+=(hash(vUv*vec2(1733.0,977.0)+fract(uTime*3.7))-0.5)*0.05;
      gl_FragColor=vec4(col,1.0);
    }`
});
composer.addPass(grade);

// ---------- particles, decals, pooled meshes ----------
const pRand = T.makeRng(77);
const layers = [
  new ParticleLayer(scene, 900, true, T.radialTexture(64, "rgba(255,255,255,1)", "rgba(255,255,255,0)", 0), scene.fog.color, scene.fog.density),
  new ParticleLayer(scene, 700, false, T.smokeTexture(64, pRand), scene.fog.color, scene.fog.density),
  new ParticleLayer(scene, 600, false, T.radialTexture(32, "rgba(255,255,255,1)", "rgba(255,255,255,0)", .45), scene.fog.color, scene.fog.density)
];
const ADD = 0, SMOKE = 1, DROP = 2;
function scorchCanvas() {
  const c = T.makeCanvas(256, 256), g = c.getContext("2d"), gr = g.createRadialGradient(128, 128, 10, 128, 128, 126);
  gr.addColorStop(0, "rgba(8,7,6,.95)"); gr.addColorStop(.55, "rgba(14,12,10,.75)"); gr.addColorStop(1, "rgba(20,18,16,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 40; k++) { const a = Math.random() * 6.28, r = 40 + Math.random() * 80; g.strokeStyle = "rgba(10,9,8,.55)"; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); g.stroke(); }
  return c;
}
const decals = new DecalPool(scene, [
  T.splatTexture(256, pRand, [92, 6, 6]), T.splatTexture(256, pRand, [80, 4, 4]), T.splatTexture(256, pRand, [100, 8, 6]), T.splatTexture(256, pRand, [70, 2, 2]),
  T.splatTexture(256, pRand, [110, 190, 30], .8), T.splatTexture(256, pRand, [90, 170, 20], .8), scorchCanvas()
], Q.low ? 50 : 110);
const SCORCH = 6;
const blastLight = new THREE.PointLight(0xff8a3a, 0, 34, 1.5); scene.add(blastLight);
const shockwave = new THREE.Mesh(new THREE.RingGeometry(.85, 1, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 1.2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
shockwave.rotation.x = -Math.PI / 2; shockwave.visible = false; scene.add(shockwave);
let shockT = 0;
// grenade meshes (pooled)
const nadeMeshes = [];
{
  const body = new THREE.MeshStandardMaterial({ color: 0x3b4422, roughness: .6, metalness: .3 }), cap = new THREE.MeshStandardMaterial({ color: 0x777a7c, roughness: .4, metalness: .8 });
  const led = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(T.radialTexture(32)), color: new THREE.Color(6, .4, .2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group(), s = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), body); s.scale.set(1, 1.2, 1); s.castShadow = true; g.add(s);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(.035, .04, .07, 8), cap); c.position.y = .12; g.add(c);
    const l = new THREE.Sprite(led.clone()); l.scale.set(.35, .35, 1); l.position.y = .16; g.add(l); g.userData.led = l;
    g.visible = false; scene.add(g); nadeMeshes.push(g);
  }
}
// medkit meshes (pooled)
const kitMeshes = [];
{
  const kc = T.makeCanvas(128, 128), g = kc.getContext("2d");
  g.fillStyle = "#e9e6de"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#c51d26"; g.fillRect(48, 18, 32, 92); g.fillRect(18, 48, 92, 32);
  g.strokeStyle = "#8d8a82"; g.lineWidth = 6; g.strokeRect(3, 3, 122, 122);
  const kt = new THREE.CanvasTexture(kc); kt.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: kt, roughness: .45, emissive: new THREE.Color(.25, .25, .25), emissiveMap: kt });
  const glowMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(T.radialTexture(64)), color: new THREE.Color(.6, 2.2, 1), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .6 });
  for (let i = 0; i < 5; i++) {
    const k = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(.5, .32, .38), mat); b.position.y = .25; b.castShadow = true; k.add(b);
    const h = new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 6, 12, Math.PI), new THREE.MeshStandardMaterial({ color: 0x333333 })); h.position.y = .41; k.add(h);
    const glow = new THREE.Sprite(glowMat); glow.scale.set(1.6, 1.6, 1); glow.position.y = .3; k.add(glow);
    k.visible = false; scene.add(k); kitMeshes.push(k);
  }
}
const muzzleSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(T.flashTexture(128)), color: new THREE.Color(5, 3.6, 2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
muzzleSprite.visible = false; scene.add(muzzleSprite);
const laser = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]), new THREE.LineBasicMaterial({ color: new THREE.Color(3, .15, .1), transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
laser.frustumCulled = false; laser.visible = false; scene.add(laser);
const tracerGeo = new THREE.BoxGeometry(.035, .035, 2.2); tracerGeo.translate(0, 0, -1.1);
const tracerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 4.6, 2.2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
const globGeo = new THREE.SphereGeometry(.17, 14, 10);
const globMat = new THREE.MeshStandardMaterial({ color: 0x8ed11c, emissive: new THREE.Color(1.4, 3.6, .25), roughness: .15 });
const casingGeo = new THREE.CylinderGeometry(.012, .012, .05, 6);
const casingMat = new THREE.MeshStandardMaterial({ color: 0xc99a3a, metalness: .9, roughness: .3 });
const casings = [];
for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(casingGeo, casingMat); m.visible = false; scene.add(m); casings.push({ m, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0 }); }
let casingNext = 0;

// supply-drop crate with flare beacon
const crate = new THREE.Group();
{
  const crateTex = new THREE.CanvasTexture(T.crateTexture(256, pRand)); crateTex.colorSpace = THREE.SRGBColorSpace;
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.05, .62, .7), new THREE.MeshStandardMaterial({ map: crateTex, roughness: .7 }));
  box.position.y = .31; box.castShadow = box.receiveShadow = true; crate.add(box);
  for (const s of [-.45, .45]) { const strap = new THREE.Mesh(new THREE.BoxGeometry(.06, .64, .72), new THREE.MeshStandardMaterial({ color: 0x1b1b17, roughness: .9 })); strap.position.set(s, .31, 0); crate.add(strap); }
  const beamTex = new THREE.CanvasTexture(T.beamTexture());
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.35, .6, 16, 20, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, color: new THREE.Color(2.2, .9, .3), transparent: true, opacity: .4, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = 8; crate.add(beam); crate.userData.beam = beam;
  const strobe = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(T.radialTexture(64)), color: new THREE.Color(8, 1.5, .5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  strobe.position.y = .78; strobe.scale.set(.8, .8, 1); crate.add(strobe); crate.userData.strobe = strobe;
  crate.visible = false; scene.add(crate);
}

// ---------- characters ----------
const lib = createActorMaterials(Q);
const soldier = buildSoldier(lib); scene.add(soldier.root);

// ---------- audio ----------
const audio = createAudio();
let soundOn = safeReadStr("afterdarkSound", "true") === "true";
audio.setEnabled(soundOn);
function sfx(kind, o) { if (soundOn) audio.sfx(kind, o); }
function updateSoundButton() {
  $("soundToggle").textContent = audio.available() ? (soundOn ? "♫ Sound: ON" : "♫ Sound: OFF") : "♫ Audio unavailable";
  $("soundToggle").setAttribute("aria-pressed", String(soundOn));
}
updateSoundButton();
$("soundToggle").addEventListener("click", () => {
  soundOn = !soundOn; safeWrite("afterdarkSound", soundOn);
  audio.init(); audio.setEnabled(soundOn); updateSoundButton();
  if (soundOn) { sfx("pickup"); showToast("AUDIO SYSTEM ONLINE"); }
});

// ---------- game state ----------
const U = 1 / 17; // the original arcade tuning used pixels/second; 17 px = 1 metre
let state = State.MENU, player, wave = 1, score = 0, waveKills = 0, spawned = 0;
let spawnTimer = .8, weaponTimer = 0, dropTimer = 2, fireCooldown = 0, toastTimer = 0, shake = 0, elapsed = 0, lastTime = 0;
let highScore = safeRead("afterdarkBest", 0), totalKills = 0, weaponsCollected = 0;
let clock = 0, damageFx = 0, slowmo = 1, groanCooldown = 0, dawn = 0, flashT = 0, beaconT = 0, hurtSoundT = 0, usingTouch = false;
let comboCount = 0, comboTimer = 0, bestCombo = 0, headshots = 0, shotsFired = 0, shotsHit = 0, grenadeKills = 0, intermission = 0, bossSpawned = false, boss = null;
let lightningT = 9, lightningFlash = 0, thunderT = -1, hintT = 0, padActive = false, shakeScale = safeReadStr("afterdarkShake", "1") === "1" ? 1 : 0, showFps = safeReadStr("afterdarkFps", "0") === "1";
const grenades = [], medkits = [], pressed = Object.create(null);
const padMove = { x: 0, z: 0 }; let padFire = false, padPrev = [];
const keys = Object.create(null), pointer = { nx: 0, ny: 0, px: 0, py: 0, down: false, inside: false };
const touchMove = { x: 0, y: 0, active: false, pointerId: null };
let mobileAutoFire = false;
const enemyPool = [], bulletPool = [], particlePool = [], enemies = [], bullets = [], particles = [], pickups = [], corpses = [], menuCrowd = [];
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const dist = (x1, z1, x2, z2) => Math.hypot(x2 - x1, z2 - z1);
const angDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
function fmt(n) { return String(Math.max(0, Math.floor(n))).padStart(5, "0"); }
function getRank() { return score >= 25000 ? "S" : score >= 18000 ? "A" : score >= 12000 ? "B" : score >= 6000 ? "C" : "D"; }
function wavePlan(n) { return { count:5+(n-1)*4, speed:52+(n-1)*8, ranged:n<3?0:Math.floor((n-1)*.85), health:2+Math.floor((n-1)/3), gap:Math.max(.28,.92-n*.085) }; }
const WEAPONS = {
  SHOTGUN: { ammo: 10, time: 13, cooldown: .56, pellets: 7, spread: .24, damage: 2.4, speed: 70, shake: .45, sound: "shotgun", flash: 110 },
  SMG: { ammo: 48, time: 16, cooldown: .105, pellets: 1, spread: .03, damage: 1, speed: 78, shake: .07, sound: "smg", flash: 55 },
  RIFLE: { ammo: 22, time: 18, cooldown: .22, pellets: 1, spread: .012, damage: 1.8, speed: 92, shake: .16, sound: "rifle", flash: 75 }
};
// Per-class tuning. hp is added to the wave's base health (mult scales it); speed multiplies the wave speed.
const ENEMY = {
  chaser: { hp: 0, speed: 1, r: .42, dmg: 8, cd: 1.1, score: 100 },
  ranged: { hp: 1, speed: .76, r: .5, dmg: 10, cd: 0, score: 150 },
  runner: { hp: -1, speed: 1.7, r: .38, dmg: 6, cd: .8, score: 120 },
  brute: { hp: 0, mult: 5, speed: .62, r: .72, dmg: 20, cd: 1.7, score: 400 },
  boss: { fixed: 90, speed: .58, r: 1.1, dmg: 26, cd: 2.1, score: 2500 }
};
const HEAD_CHANCE = { RIFLE: .32, SMG: .12, SHOTGUN: .07 };
$("best").textContent = fmt(highScore);

// ---------- pools: enemies, projectiles, particles ----------
const enemyFactory = () => ({ type: "chaser", x: 0, z: 0, r: .42, hp: 2, maxHp: 2, speed: 3, shoot: 1, strafe: 1, flash: 0, attack: 0, attackCd: 0, spitAnim: 0, pendingSpit: 0, walk: 0, deadT: 0, fallDir: -1, facing: 0, inside: false, mouthX: 0, mouthZ: 0, groan: 3, moving: false, speedNorm: 1, active: false, models: {}, model: null, stagger: 0, kvx: 0, kvz: 0, windup: 0, charging: 0, chargeCd: 4, chargeDir: 0, chargeHit: false, decap: false, fly: false, fountain: 0, lastStep: 0, detour: 0, detourSide: 1, stuckT: 0 });
const bulletFactory = () => ({ x: 0, y: 0, z: 0, px: 0, pz: 0, vx: 0, vy: 0, vz: 0, r: .05, life: 1, damage: 1, enemy: false, active: false, mesh: null, glob: null });
const particleFactory = () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: .3, maxLife: .3, size: .1, grow: 0, r: 1, g: 1, b: 1, a: 1, rot: 0, spin: 0, drag: 0, grav: 0, layer: 0, fadeIn: false, floor: false, active: false });
function obtain(pool, factory) { return pool.pop() || factory(); }
function release(list, obj, pool) {
  const i = list.indexOf(obj); if (i >= 0) list.splice(i, 1);
  obj.active = false; pool.push(obj);
  if (obj.models) for (const k in obj.models) obj.models[k].root.visible = false;
  if (obj.mesh) obj.mesh.visible = false; if (obj.glob) obj.glob.visible = false;
}
function modelFor(e, type) {
  if (!e.models[type]) { const m = buildZombie(type, lib); e.models[type] = m; scene.add(m.root); }
  for (const k in e.models) e.models[k].root.visible = k === type;
  e.model = e.models[type]; resetPose(e.model);
  return e.model;
}
function emit(layer, x, y, z, life, size, r, g, b, a, vx, vy, vz, o) {
  if (particles.length >= 2000) return;
  const p = obtain(particlePool, particleFactory);
  p.active = true; p.layer = layer; p.x = x; p.y = y; p.z = z; p.life = p.maxLife = life; p.size = size; p.r = r; p.g = g; p.b = b; p.a = a;
  p.vx = vx; p.vy = vy; p.vz = vz; p.grow = o && o.grow || 0; p.drag = o && o.drag || 0; p.grav = o && o.grav || 0; p.rot = Math.random() * 6.28;
  p.spin = o && o.spin || 0; p.fadeIn = !!(o && o.fadeIn); p.floor = !!(o && o.floor);
  particles.push(p);
}
function clearWorld() {
  while (enemies.length) release(enemies, enemies[enemies.length - 1], enemyPool);
  while (corpses.length) release(corpses, corpses[corpses.length - 1], enemyPool);
  while (menuCrowd.length) release(menuCrowd, menuCrowd[menuCrowd.length - 1], enemyPool);
  while (bullets.length) release(bullets, bullets[bullets.length - 1], bulletPool);
  while (particles.length) release(particles, particles[particles.length - 1], particlePool);
  pickups.length = 0; crate.visible = false; decals.clear();
  for (const g of grenades) g.m.visible = false; grenades.length = 0;
  for (const k of medkits) k.m.visible = false; medkits.length = 0;
  boss = null; $("bossBar").classList.remove("show");
  for (const c of casings) c.m.visible = false;
}
function resetPlayer() {
  player = { x: 0, z: 5, r: .42, hp: 100, maxHp: 100, speed: 6.8, vx: 0, vz: 0, weapon: null, ammo: 0, invuln: 0, angle: -Math.PI / 2, moveAmt: 0, moveDir: 0, walk: 0, recoil: 0, dead: false, deathT: 0, deathAnim: null, stamina: 100, rollT: 0, rollCd: 0, rollDir: 0, shoveT: 0, shoveCd: 0, throwT: 0, grenades: 2, kbx: 0, kbz: 0, lastStep: 0 };
  resetPose(soldier); soldier.root.visible = true;
}

// ---------- UI helpers ----------
function showToast(text) { toast.textContent = text; toast.classList.add("show"); toastTimer = 2.4; sfx("toast"); }
const popups = [];
for (let i = 0; i < 14; i++) { const el = document.createElement("div"); el.className = "popup"; arenaEl.appendChild(el); popups.push({ el, x: 0, y: 0, z: 0, t: 0 }); }
let popupNext = 0;
function popup(text, x, z, cls) {
  const p = popups[popupNext]; popupNext = (popupNext + 1) % popups.length;
  p.el.textContent = text; p.el.className = "popup show " + (cls || ""); p.x = x; p.y = 2.3; p.z = z; p.t = 1;
}
const v3 = new THREE.Vector3(), v3b = new THREE.Vector3();
let viewW = 960, viewH = 600;
function toScreen(x, y, z) { v3.set(x, y, z).project(camera); return { x: (v3.x * .5 + .5) * viewW, y: (-v3.y * .5 + .5) * viewH, behind: v3.z > 1 }; }

// ---------- flow ----------
function beginGame() {
  audio.init(); clearWorld(); resetPlayer(); wave = 1; score = 0; waveKills = 0; spawned = 0; spawnTimer = .8; weaponTimer = 0; dropTimer = 2.4;
  fireCooldown = 0; elapsed = 0; totalKills = 0; weaponsCollected = 0; dawn = 0; slowmo = 1; damageFx = 0; state = State.PLAYING; overlay.classList.add("hidden");
  comboCount = 0; comboTimer = 0; bestCombo = 0; headshots = 0; shotsFired = 0; shotsHit = 0; grenadeKills = 0; intermission = 0; bossSpawned = false; boss = null;
  hintT = 12; $("hint").textContent = usingTouch ? "ROLL dodges attacks · NADE throws a grenade · FIRE while unarmed shoves" : "SHIFT dodge roll  ·  F / right-click shove  ·  G grenade  ·  unarmed? click to shove";
  arenaEl.classList.add("playing", "started");
  $("statusLine").textContent = "OBJECTIVE: SURVIVE. ADAPT. ESCAPE."; startWave();
}
function startWave() {
  const p = wavePlan(wave); waveKills = 0; spawned = 0; spawnTimer = 1.1;
  showToast("WAVE " + String(wave).padStart(2, "0") + "  //  " + p.count + " INFECTED");
  $("statusLine").textContent = "WAVE " + wave + "/6  •  ELIMINATE " + p.count + " INFECTED"; sfx("wave");
}
const MOUTHS = [
  () => ({ x: rand(-5, 5), z: -31, mx: 0, mz: -ARENA.z }), () => ({ x: rand(-5, 5), z: 31, mx: 0, mz: ARENA.z }),
  () => ({ x: -41, z: rand(-5, 5), mx: -ARENA.x, mz: 0 }), () => ({ x: 41, z: rand(-5, 5), mx: ARENA.x, mz: 0 })
];
function pickType(plan) {
  const count = t => enemies.filter(x => x.type === t).length;
  if (count("ranged") < plan.ranged && Math.random() < .7) return "ranged";
  const bruteCap = wave >= 5 ? 2 : wave >= 4 ? 1 : 0;
  if (count("brute") < bruteCap && Math.random() < .16) return "brute";
  if (wave >= 2 && Math.random() < .08 + wave * .05) return "runner";
  return "chaser";
}
function spawnEnemy(forceType) {
  const plan = wavePlan(wave), e = obtain(enemyPool, enemyFactory), type = forceType || pickType(plan), S = ENEMY[type];
  const p = MOUTHS[Math.floor(Math.random() * 4)](), hp = S.fixed || Math.max(1, (plan.health + S.hp) * (S.mult || 1));
  Object.assign(e, { active: true, type, x: p.x, z: p.z, mouthX: p.mx + rand(-3, 3) * (p.mx ? 0 : 1), mouthZ: p.mz + rand(-3, 3) * (p.mz ? 0 : 1),
    hp, maxHp: hp, speed: plan.speed * U * S.speed * rand(.9, 1.1), r: S.r,
    shoot: rand(.7, 1.8), strafe: Math.random() < .5 ? -1 : 1, flash: 0, attack: 0, attackCd: 0, spitAnim: 0, pendingSpit: 0, inside: false, deadT: 0, groan: rand(1, 4),
    facing: Math.atan2(-p.z, -p.x), walk: Math.random() * 6, stagger: 0, kvx: 0, kvz: 0, windup: 0, charging: 0, chargeCd: rand(3, 6), chargeHit: false, decap: false, fly: false, fountain: 0, swung: false, detour: 0, stuckT: 0, ox: undefined });
  e.speedNorm = e.speed / (type === "boss" ? 2.4 : 3.4);
  const m = modelFor(e, e.type); m.root.position.set(e.x, 0, e.z);
  enemies.push(e); if (!forceType) spawned++;
  return e;
}
function spawnWeapon() {
  const roll = Math.random(), type = roll < .34 ? "SHOTGUN" : roll < .68 ? "SMG" : "RIFLE";
  let best = null;
  for (let k = 0; k < 30; k++) {
    const x = rand(-ARENA.x + 3, ARENA.x - 3), z = rand(-ARENA.z + 3, ARENA.z - 3);
    if (world.circles.some(c => dist(x, z, c.x, c.z) < c.r + 1.6)) continue;
    const d = dist(x, z, player.x, player.z);
    if (d > 6 && d < 22) { best = { x, z }; break; }
    if (!best) best = { x, z };
  }
  pickups.push({ x: best.x, z: best.z, type, life: 10, phase: 0 });
  crate.position.set(best.x, 0, best.z); crate.rotation.y = Math.random() * 3; crate.visible = true;
  showToast(type + " SUPPLY DROP INBOUND\n10 SECONDS TO COLLECT");
  sfx("beacon");
}
function spawnBullet(x, y, z, vx, vz, enemy, damage, r, life, vy) {
  const b = obtain(bulletPool, bulletFactory);
  Object.assign(b, { active: true, x, y, z, px: x, pz: z, vx, vz, vy: vy || 0, enemy: !!enemy, damage: damage || 1, r: r || .05, life: life || 1.2 });
  if (enemy) { if (!b.glob) { b.glob = new THREE.Mesh(globGeo, globMat); scene.add(b.glob); } b.glob.visible = true; b.glob.position.set(x, y, z); if (b.mesh) b.mesh.visible = false; }
  else { if (!b.mesh) { b.mesh = new THREE.Mesh(tracerGeo, tracerMat); b.mesh.frustumCulled = false; scene.add(b.mesh); } b.mesh.visible = true; b.mesh.position.set(x, y, z); b.mesh.rotation.y = Math.atan2(vx, vz); b.mesh.scale.z = .2; if (b.glob) b.glob.visible = false; }
  bullets.push(b); return b;
}

// ---------- effects ----------
function bloodSpray(x, y, z, dx, dz, amount) {
  for (let i = 0; i < amount; i++) {
    const s = rand(1.5, 6), a = Math.atan2(dz, dx) + rand(-.7, .7);
    emit(DROP, x, y, z, rand(.35, .8), rand(.03, .07), rand(.22, .35), 0, 0, 1, Math.cos(a) * s, rand(.5, 3.5), Math.sin(a) * s, { grav: 14, drag: 1.5, floor: true });
  }
  for (let i = 0; i < amount / 3; i++) emit(SMOKE, x, y, z, rand(.35, .7), rand(.25, .45), .22, 0, 0, .5, dx * rand(1, 2.5) + rand(-.4, .4), rand(-.2, .6), dz * rand(1, 2.5) + rand(-.4, .4), { grow: .7, drag: 3 });
}
function sparks(x, y, z) {
  for (let i = 0; i < 9; i++) { const a = Math.random() * 6.28, s = rand(2, 7); emit(ADD, x, y, z, rand(.12, .35), rand(.03, .06), 4, 2.6, 1.2, 1, Math.cos(a) * s, rand(0, 4), Math.sin(a) * s, { grav: 12, floor: true }); }
  emit(SMOKE, x, y, z, .6, .3, .35, .35, .37, .35, 0, .6, 0, { grow: .8, drag: 1 });
  sfx("spark", { pan: clamp((x - player.x) / 14, -1, 1), vol: .6 });
}
function acidSplash(x, y, z) {
  for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, s = rand(1, 4.5); emit(ADD, x, y, z, rand(.3, .7), rand(.05, .11), .8, 2.6, .2, 1, Math.cos(a) * s, rand(1, 4), Math.sin(a) * s, { grav: 12, floor: true }); }
  for (let i = 0; i < 5; i++) emit(SMOKE, x + rand(-.3, .3), .3, z + rand(-.3, .3), rand(.8, 1.4), .5, .35, .55, .15, .35, rand(-.3, .3), rand(.5, 1.1), rand(-.3, .3), { grow: 1.2, drag: .6, fadeIn: true });
  decals.add(x, z, rand(1.1, 1.8), 4 + (Math.random() * 2 | 0));
  sfx("sizzle", { pan: clamp((x - player.x) / 14, -1, 1) });
}
function ejectCasing(x, y, z, angle) {
  const c = casings[casingNext]; casingNext = (casingNext + 1) % casings.length;
  const rx = -Math.sin(angle), rz = Math.cos(angle);
  Object.assign(c, { x, y, z, vx: rx * rand(1.5, 2.5) + rand(-.3, .3), vy: rand(1.8, 2.8), vz: rz * rand(1.5, 2.5) + rand(-.3, .3), life: 3 });
  c.m.visible = true;
}

// ---------- combat ----------
function nearestEnemy() {
  let target = null, best = Infinity;
  for (const e of enemies) { const d = dist(player.x, player.z, e.x, e.z); if (d < best) { best = d; target = e; } }
  return target;
}
const raycaster = new THREE.Raycaster(), aimPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.3), aimPoint = new THREE.Vector3();
function updateAim() {
  if (!pointer.inside) return false;
  raycaster.setFromCamera({ x: pointer.nx, y: pointer.ny }, camera);
  if (!raycaster.ray.intersectPlane(aimPlane, aimPoint)) return false;
  if (dist(aimPoint.x, aimPoint.z, player.x, player.z) > .6) player.angle = Math.atan2(aimPoint.z - player.z, aimPoint.x - player.x);
  return true;
}
const muzzlePos = new THREE.Vector3();
function fire() {
  if (state !== State.PLAYING || player.dead || !player.weapon || player.ammo <= 0 || fireCooldown > 0) return;
  if (mobileAutoFire) { const t = nearestEnemy(); if (t) player.angle = Math.atan2(t.z - player.z, t.x - player.x); } else updateAim();
  const W = WEAPONS[player.weapon], gun = soldier.guns[player.weapon];
  soldier.root.rotation.y = Math.PI / 2 - player.angle; soldier.root.updateMatrixWorld(true);
  muzzlePos.set(0, .02, gun.userData.muzzle).applyMatrix4(gun.matrixWorld);
  for (let i = 0; i < W.pellets; i++) {
    const a = player.angle + rand(-W.spread, W.spread), sp = W.speed * rand(.92, 1.05);
    spawnBullet(muzzlePos.x, muzzlePos.y, muzzlePos.z, Math.cos(a) * sp, Math.sin(a) * sp, false, W.damage, .05, 30 / W.speed);
  }
  shotsFired += W.pellets;
  player.ammo--; fireCooldown = W.cooldown; player.recoil = 1; shake = Math.max(shake, W.shake); sfx(W.sound);
  flashT = .055; muzzleLight.intensity = W.flash; muzzleLight.position.copy(muzzlePos);
  muzzleSprite.position.copy(muzzlePos); muzzleSprite.material.rotation = Math.random() * 6.28;
  const fs = player.weapon === "SHOTGUN" ? 1.3 : .8; muzzleSprite.scale.set(fs, fs, 1); muzzleSprite.visible = true;
  const c = Math.cos(player.angle), s = Math.sin(player.angle);
  for (let i = 0; i < 3; i++) emit(SMOKE, muzzlePos.x + c * .1, muzzlePos.y, muzzlePos.z + s * .1, rand(.5, 1), .12, .55, .55, .58, .28, c * rand(.5, 1.5), rand(.2, .6), s * rand(.5, 1.5), { grow: .9, drag: 2.5 });
  for (let i = 0; i < 4; i++) emit(ADD, muzzlePos.x, muzzlePos.y, muzzlePos.z, rand(.05, .14), .03, 5, 3, 1.2, 1, c * rand(4, 9) + rand(-1, 1), rand(-.5, 1), s * rand(4, 9) + rand(-1, 1), { drag: 4 });
  ejectCasing(player.x + c * .2, 1.35, player.z + s * .2, player.angle);
}
function loseWeapon() { player.weapon = null; player.ammo = 0; weaponTimer = 0; dropTimer = rand(7, 10); showToast("UNARMED // EVADE UNTIL NEXT DROP"); sfx("empty"); }
function collectWeapon(p) {
  const W = WEAPONS[p.type];
  player.weapon = p.type; player.ammo = W.ammo; weaponTimer = W.time; weaponsCollected++; score += 50;
  showToast(p.type + " EQUIPPED  •  " + player.ammo + " ROUNDS"); sfx("pickup");
  popup("+50", p.x, p.z, "gold");
  for (let i = 0; i < 20; i++) { const a = Math.random() * 6.28; emit(ADD, p.x, .5, p.z, rand(.3, .7), .06, 3, 2, .6, 1, Math.cos(a) * rand(1, 4), rand(1, 4), Math.sin(a) * rand(1, 4), { grav: 6 }); }
  crate.visible = false;
}
function damagePlayer(amount, kind) {
  if (player.invuln > 0 || player.dead) return;
  player.hp -= amount; player.invuln = .22; shake = Math.max(shake, .3);
  comboTimer = Math.min(comboTimer, .6); damageFx = Math.min(1, damageFx + .45 + amount * .03);
  if (hurtSoundT <= 0) { sfx("hurt"); hurtSoundT = .4; }
  bloodSpray(player.x, 1.3, player.z, rand(-1, 1), rand(-1, 1), 6);
  if (kind !== "acid" && Math.random() < .5) decals.add(player.x + rand(-.4, .4), player.z + rand(-.4, .4), rand(.4, .8), Math.random() * 4 | 0);
}
function addScore(base, x, z, cls, label) {
  comboCount = comboTimer > 0 ? comboCount + 1 : 1; comboTimer = 3; bestCombo = Math.max(bestCombo, comboCount);
  const mult = comboCount >= 10 ? 4 : comboCount >= 6 ? 3 : comboCount >= 3 ? 2 : 1, pts = base * mult;
  score += pts; popup((label ? label + "  " : "") + "+" + pts + (mult > 1 ? " ×" + mult : ""), x, z, cls);
  if (comboCount === 3 || comboCount === 6 || comboCount === 10) sfx("combo", { level: mult });
}
function killEnemy(e, b, how, origin) {
  const S = ENEMY[e.type];
  waveKills++; totalKills++;
  const i = enemies.indexOf(e); if (i >= 0) enemies.splice(i, 1);
  if (e === boss) { boss = null; $("bossBar").classList.remove("show"); slowmo = .3; setTimeout(() => { slowmo = 1; }, 900); shake = Math.max(shake, 1.2); showToast("THE ABOMINATION IS DOWN"); }
  e.deadT = 0; e.stagger = 0; e.windup = 0; e.charging = 0; e.attack = 0;
  let dx = b ? b.vx : Math.cos(e.facing), dz = b ? b.vz : Math.sin(e.facing);
  if (origin) { dx = e.x - origin.x; dz = e.z - origin.z; }
  const dl = Math.hypot(dx, dz) || 1;
  e.fallDir = (dx / dl) * Math.cos(e.facing) + (dz / dl) * Math.sin(e.facing) > 0 ? 1 : -1;
  if (how === "blast" && e.type !== "boss") { e.fly = true; e.fvx = dx / dl * rand(4, 8); e.fvz = dz / dl * rand(4, 8); e.fvy = rand(5, 8.5); e.fspin = rand(-5, 5); grenadeKills++; }
  if (how === "head") { e.decap = true; e.model.head.visible = false; e.fountain = 1.3; headshots++; sfx("headshot", { pan: clamp((e.x - player.x) / 14, -1, 1) }); }
  corpses.push(e);
  const big = e.type === "brute" || e.type === "boss";
  bloodSpray(e.x, 1.2 * e.model.baseScale, e.z, dx / dl, dz / dl, big ? 30 : e.type === "ranged" ? 18 : 14);
  decals.add(e.x + dx / dl * .9, e.z + dz / dl * .9, rand(1.6, 2.6) * (big ? 1.6 : 1), Math.random() * 4 | 0);
  if (e.type === "ranged") acidSplash(e.x, .6, e.z);
  sfx("kill", { pan: clamp((e.x - player.x) / 14, -1, 1) });
  addScore(S.score + (how === "head" ? 50 : 0), e.x, e.z, e.type === "ranged" ? "toxic" : big ? "gold" : "", how === "head" ? "HEADSHOT" : how === "blast" ? "BOOM" : how === "shove" ? "STOMPED" : "");
  // medkit drops: more likely when you are hurt, guaranteed from big enemies
  const chance = e.type === "boss" ? 1 : e.type === "brute" ? .5 : .07 + (player.hp < 50 ? .1 : 0);
  if (Math.random() < chance) dropMedkit(e.x, e.z);
}
function dropMedkit(x, z) {
  const m = kitMeshes.find(k => !k.visible); if (!m) return;
  m.visible = true; m.position.set(x, 0, z); medkits.push({ x, z, life: 16, m });
}
function shove() {
  if (player.shoveCd > 0 || player.rollT > 0 || player.dead) return;
  player.shoveCd = .7; player.shoveT = .3; sfx("shove");
  let hits = 0;
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i], dx = e.x - player.x, dz = e.z - player.z, d = Math.hypot(dx, dz) || .01;
    if (d > e.r + player.r + 1.5 || (d > 1.1 && Math.abs(angDiff(player.angle, Math.atan2(dz, dx))) > 1.15)) continue;
    const heavy = e.type === "brute" || e.type === "boss", push = heavy ? 2 : 8;
    e.kvx = dx / d * push; e.kvz = dz / d * push; e.stagger = heavy ? .25 : .75; e.flash = .08; e.attack = 0; e.windup = 0; e.charging = 0;
    e.hp -= e.type === "boss" ? .4 : .7; hits++;
    bloodSpray(e.x, 1.2, e.z, dx / d, dz / d, 4);
    if (e.hp <= 0) killEnemy(e, null, "shove", { x: player.x, z: player.z });
  }
  if (hits) { shake = Math.max(shake, .2); sfx("flesh", { vol: 1 }); }
}
function throwGrenade() {
  if (player.dead || player.throwT > 0 || player.rollT > 0) return;
  if (player.grenades <= 0) { showToast("NO GRENADES — CLEAR A WAVE FOR MORE"); return; }
  const m = nadeMeshes.find(n => !n.visible); if (!m) return;
  let tx, tz;
  if (pointer.inside && !usingTouch && !padActive && updateAim()) { tx = aimPoint.x; tz = aimPoint.z; }
  else { const t = nearestEnemy(); if (t && dist(t.x, t.z, player.x, player.z) < 16) { tx = t.x; tz = t.z; } else { tx = player.x + Math.cos(player.angle) * 9; tz = player.z + Math.sin(player.angle) * 9; } }
  let dx = tx - player.x, dz = tz - player.z, d = Math.hypot(dx, dz) || 1;
  const want = clamp(d, 3, 15); tx = player.x + dx / d * want; tz = player.z + dz / d * want; d = want;
  player.angle = Math.atan2(dz, dx);
  const flight = .55 + d * .035, sx = player.x + Math.cos(player.angle) * .4, sz = player.z + Math.sin(player.angle) * .4, sy = 1.7, G = 16;
  grenades.push({ x: sx, y: sy, z: sz, vx: (tx - sx) / flight, vz: (tz - sz) / flight, vy: (.1 - sy + .5 * G * flight * flight) / flight, fuse: 1.8, m });
  m.visible = true; m.position.set(sx, sy, sz);
  player.grenades--; player.throwT = .4; sfx("pin");
}
function explode(x, z) {
  blastLight.position.set(x, 1.6, z); blastLight.intensity = 1600;
  shockwave.position.set(x, .2, z); shockwave.scale.setScalar(.5); shockwave.visible = true; shockT = 0;
  for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, s = rand(1, 7); emit(ADD, x + rand(-.4, .4), rand(.3, 1.4), z + rand(-.4, .4), rand(.25, .7), rand(.6, 1.2), 4, rand(1.4, 2.2), .4, 1, Math.cos(a) * s, rand(1, 6), Math.sin(a) * s, { grow: 1.5, drag: 3.5 }); }
  for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, s = rand(6, 16); emit(ADD, x, .5, z, rand(.3, .9), rand(.03, .07), 5, 3, 1.2, 1, Math.cos(a) * s, rand(2, 9), Math.sin(a) * s, { grav: 14, floor: true, drag: .6 }); }
  for (let i = 0; i < 26; i++) emit(SMOKE, x + rand(-1, 1), rand(.4, 2), z + rand(-1, 1), rand(2.5, 4.5), rand(.8, 1.4), .09, .085, .08, .7, rand(-1, 1), rand(1, 3), rand(-1, 1), { grow: 3.5, drag: .8, fadeIn: true });
  for (let i = 0; i < 24; i++) { const a = Math.random() * 6.28, s = rand(3, 10); emit(DROP, x, .3, z, rand(.6, 1.2), rand(.05, .1), .12, .11, .1, 1, Math.cos(a) * s, rand(3, 9), Math.sin(a) * s, { grav: 20, floor: true }); }
  decals.add(x, z, rand(3.4, 4.2), SCORCH);
  const pd = dist(x, z, player.x, player.z);
  shake = Math.max(shake, clamp(1.3 - pd / 18, .25, 1.3)); damageFx = Math.max(damageFx, clamp(.6 - pd / 20, 0, .6));
  sfx("explosion", { pan: clamp((x - player.x) / 14, -1, 1), vol: clamp(1.3 - pd / 40, .5, 1.3) });
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i], d = dist(x, z, e.x, e.z);
    if (d > 5.5 + e.r) continue;
    const k = 1 - clamp(d / (5.5 + e.r), 0, 1);
    e.hp -= (2 + k * 10) * (e.type === "boss" ? .7 : 1); e.flash = .1;
    if (e.hp <= 0) { killEnemy(e, null, "blast", { x, z }); continue; }
    const dd = d || .01; e.kvx = (e.x - x) / dd * 7 * k; e.kvz = (e.z - z) / dd * 7 * k; e.stagger = .9;
  }
  if (pd < 4.2) { damagePlayer(4 + 26 * (1 - pd / 4.2), "blast"); const dd = pd || .01; player.kbx = (player.x - x) / dd * 8; player.kbz = (player.z - z) / dd * 8; }
}
function bossSlam() {
  shake = Math.max(shake, 1); sfx("slam", { pan: clamp((boss.x - player.x) / 14, -1, 1) });
  shockwave.position.set(boss.x, .2, boss.z); shockwave.scale.setScalar(.5); shockwave.visible = true; shockT = 0;
  for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, s = rand(3, 9); emit(SMOKE, boss.x + Math.cos(a) * 1.5, .3, boss.z + Math.sin(a) * 1.5, rand(.8, 1.5), .6, .3, .28, .25, .6, Math.cos(a) * s, rand(.3, 1.5), Math.sin(a) * s, { grow: 1.6, drag: 2.2 }); }
  for (let i = 0; i < 20; i++) { const a = Math.random() * 6.28; emit(DROP, boss.x, .2, boss.z, rand(.6, 1), rand(.06, .12), .2, .18, .16, 1, Math.cos(a) * rand(3, 8), rand(3, 7), Math.sin(a) * rand(3, 8), { grav: 20, floor: true }); }
  decals.add(boss.x, boss.z, 3.4, SCORCH);
  const d = dist(boss.x, boss.z, player.x, player.z);
  if (d < 4.2 && player.rollT <= 0) { damagePlayer(ENEMY.boss.dmg * (1 - d / 6), "slam"); const dd = d || .01; player.kbx = (player.x - boss.x) / dd * 10; player.kbz = (player.z - boss.z) / dd * 10; }
}
function segHitsCircle(ax, az, bx, bz, cx, cz, r) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-6;
  const t = clamp(((cx - ax) * dx + (cz - az) * dz) / l2, 0, 1), px = ax + dx * t - cx, pz = az + dz * t - cz;
  return px * px + pz * pz < r * r;
}
function hitsObstacle(ax, az, bx, bz, y) {
  if (y < 1.6) for (const c of world.circles) if (segHitsCircle(ax, az, bx, bz, c.x, c.z, c.r * .8)) return true;
  for (const b of world.boxes) if (bx > b.minX && bx < b.maxX && bz > b.minZ && bz < b.maxZ) return true;
  return false;
}
function pushOut(o, rad) {
  for (const c of world.circles) {
    const dx = o.x - c.x, dz = o.z - c.z, rr = rad + c.r, d2 = dx * dx + dz * dz;
    if (d2 < rr * rr) { const d = Math.sqrt(d2) || .001; o.x = c.x + dx / d * rr; o.z = c.z + dz / d * rr; }
  }
  for (const b of world.boxes) {
    if (o.x > b.minX - rad && o.x < b.maxX + rad && o.z > b.minZ - rad && o.z < b.maxZ + rad) {
      const l = o.x - (b.minX - rad), r = (b.maxX + rad) - o.x, t = o.z - (b.minZ - rad), bt = (b.maxZ + rad) - o.z, m = Math.min(l, r, t, bt);
      if (m === l) o.x = b.minX - rad; else if (m === r) o.x = b.maxX + rad; else if (m === t) o.z = b.minZ - rad; else o.z = b.maxZ + rad;
    }
  }
}

// ---------- simulation (only runs in PLAYING) ----------
function update(dt) {
  if(state!==State.PLAYING)return;
  elapsed += dt; fireCooldown = Math.max(0, fireCooldown - dt); player.invuln = Math.max(0, player.invuln - dt); hurtSoundT -= dt; groanCooldown -= dt;
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) toast.classList.remove("show"); }
  comboTimer = Math.max(0, comboTimer - dt); if (comboTimer <= 0) comboCount = 0;
  hintT = Math.max(0, hintT - dt);
  if (player.dead) {
    player.deathT += dt;
    if (player.deathT > .9) { slowmo = 1; finish(false); }
    return;
  }
  // abilities: edge-triggered presses from keyboard, mouse, touch and gamepad
  player.stamina = Math.min(100, player.stamina + dt * (player.rollT > 0 ? 0 : 26));
  player.rollCd -= dt; player.shoveCd -= dt; player.shoveT = Math.max(0, player.shoveT - dt); player.throwT = Math.max(0, player.throwT - dt);
  const ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + touchMove.x + padMove.x;
  const iz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0) + touchMove.y + padMove.z;
  const il = Math.hypot(ix, iz), k = Math.min(1, il);
  if (pressed.roll) {
    if (player.rollT <= 0 && player.rollCd <= 0 && player.stamina >= 30) {
      player.rollDir = il > .1 ? Math.atan2(iz, ix) : player.angle; player.rollT = .42; player.rollCd = .5; player.stamina -= 30;
      player.invuln = Math.max(player.invuln, .42); sfx("roll");
      for (let i = 0; i < 6; i++) emit(SMOKE, player.x, .15, player.z, rand(.5, .9), .3, .3, .3, .32, .35, rand(-1, 1), rand(.2, .6), rand(-1, 1), { grow: .9, drag: 2 });
    } else if (player.stamina < 30) showToast("TOO EXHAUSTED TO ROLL");
  }
  if (pressed.shove) shove();
  if (pressed.nade) throwGrenade();
  for (const k2 in pressed) pressed[k2] = false;
  // movement (keyboard + virtual joystick + gamepad share one vector)
  if (player.rollT > 0) {
    player.rollT -= dt; player.vx = Math.cos(player.rollDir) * 12.5; player.vz = Math.sin(player.rollDir) * 12.5;
  } else {
    const tvx = il > .05 ? ix / il * player.speed * k : 0, tvz = il > .05 ? iz / il * player.speed * k : 0;
    const acc = Math.min(1, dt * 14); player.vx += (tvx - player.vx) * acc; player.vz += (tvz - player.vz) * acc;
  }
  player.x += (player.vx + player.kbx) * dt; player.z += (player.vz + player.kbz) * dt;
  const kd = Math.exp(-dt * 7); player.kbx *= kd; player.kbz *= kd;
  player.x = clamp(player.x, -ARENA.x, ARENA.x); player.z = clamp(player.z, -ARENA.z, ARENA.z);
  pushOut(player, player.r);
  const sp = Math.hypot(player.vx, player.vz); player.moveAmt = player.rollT > 0 ? 0 : Math.min(1, sp / player.speed); if (sp > .3) player.moveDir = Math.atan2(player.vz, player.vx);
  if (player.moveAmt > .2) { const step = Math.floor(player.walk / Math.PI); if (step !== player.lastStep) { player.lastStep = step; sfx("step", { pan: 0 }); } }
  // aiming
  if (mobileAutoFire && enemies.length) { const t = nearestEnemy(); player.angle = Math.atan2(t.z - player.z, t.x - player.x); }
  else if (padActive) { /* right stick sets the angle in pollPad() */ }
  else if (!updateAim() && usingTouch && sp > .5) player.angle += angDiff(player.angle, player.moveDir) * Math.min(1, dt * 10);
  const wantsFire = pointer.down || keys.space || mobileAutoFire || padFire;
  if (wantsFire && player.rollT <= 0) {
    if (player.weapon) fire();
    else { const t = nearestEnemy(); if (t && dist(t.x, t.z, player.x, player.z) < 2.6) { if (mobileAutoFire || padActive) player.angle = Math.atan2(t.z - player.z, t.x - player.x); shove(); } }
  }
  player.recoil = Math.max(0, player.recoil - dt * 7);
  if (player.weapon) { weaponTimer -= dt; if (weaponTimer <= 0 || player.ammo <= 0) loseWeapon(); }
  else { dropTimer -= dt; if (dropTimer <= 0 && !pickups.length) spawnWeapon(); }
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i]; p.life -= dt; p.phase += dt;
    if (dist(p.x, p.z, player.x, player.z) < player.r + .9) { collectWeapon(p); pickups.splice(i, 1); continue; }
    if (p.life <= 0) { pickups.splice(i, 1); crate.visible = false; showToast("SUPPLY DROP LOST — KEEP MOVING"); dropTimer = rand(6, 9); }
  }
  for (let i = medkits.length - 1; i >= 0; i--) {
    const m = medkits[i]; m.life -= dt;
    if (player.hp < player.maxHp && dist(m.x, m.z, player.x, player.z) < player.r + .8) {
      const heal = Math.min(30, player.maxHp - player.hp); player.hp += heal; sfx("heal"); popup("+" + Math.round(heal) + " HP", m.x, m.z, "heal");
      for (let j = 0; j < 16; j++) emit(ADD, player.x + rand(-.4, .4), rand(.3, 1.8), player.z + rand(-.4, .4), rand(.5, 1), .08, .6, 2.4, 1, 1, 0, rand(.6, 1.6), 0);
      m.m.visible = false; medkits.splice(i, 1); continue;
    }
    if (m.life <= 0) { m.m.visible = false; medkits.splice(i, 1); }
  }
  // grenades in flight
  for (let i = grenades.length - 1; i >= 0; i--) {
    const g = grenades[i]; g.fuse -= dt; g.vy -= 16 * dt;
    g.x += g.vx * dt; g.y += g.vy * dt; g.z += g.vz * dt;
    if (g.y < .09) { g.y = .09; if (Math.abs(g.vy) > 1.5) sfx("bounce", { pan: clamp((g.x - player.x) / 14, -1, 1), vol: .7 }); g.vy = Math.abs(g.vy) * .32; g.vx *= .55; g.vz *= .55; }
    pushOut(g, .1);
    g.m.position.set(g.x, g.y, g.z); g.m.rotation.x += dt * 9; g.m.userData.led.visible = Math.sin(g.fuse * (g.fuse < .6 ? 40 : 14)) > 0;
    if (g.fuse <= 0) { g.m.visible = false; grenades.splice(i, 1); explode(g.x, g.z); }
  }
  // waves (with a short breather between them)
  const plan = wavePlan(wave);
  if (intermission > 0) { intermission -= dt; if (intermission <= 0) { wave++; startWave(); if (!player.weapon) dropTimer = Math.min(dropTimer, 2.8); } }
  else if (spawned < plan.count) { spawnTimer -= dt; if (spawnTimer <= 0 && enemies.length < Math.min(15, plan.count)) { spawnEnemy(); spawnTimer = plan.gap; } }
  if (wave === 6 && !bossSpawned && spawned >= Math.floor(plan.count / 2)) {
    bossSpawned = true; boss = spawnEnemy("boss"); $("bossBar").classList.add("show");
    showToast("⚠ THE ABOMINATION HAS ENTERED THE ZONE"); sfx("roar", { pitch: 55, dur: 2, vol: 1.2 }); shake = Math.max(shake, .7);
  }
  // projectiles
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i]; b.px = b.x; b.pz = b.z; b.x += b.vx * dt; b.z += b.vz * dt; b.y += b.vy * dt; b.life -= dt;
    if (b.enemy) { b.vy -= 2.5 * dt; b.glob.position.set(b.x, b.y, b.z); if (Math.random() < .7) emit(ADD, b.x, b.y, b.z, .35, .14, .5, 1.6, .15, .8, rand(-.2, .2), rand(-.1, .3), rand(-.2, .2), { grow: -.1 }); }
    else { b.mesh.position.set(b.x, b.y, b.z); b.mesh.scale.z = Math.min(1, b.mesh.scale.z + dt * 14); }
    if (b.life <= 0 || b.y <= .05 || Math.abs(b.x) > 70 || Math.abs(b.z) > 70) { if (b.enemy) acidSplash(b.x, .1, b.z); release(bullets, b, bulletPool); continue; }
    if (hitsObstacle(b.px, b.pz, b.x, b.z, b.y)) { if (b.enemy) acidSplash(b.x, b.y, b.z); else sparks(b.x, b.y, b.z); release(bullets, b, bulletPool); continue; }
    if (b.enemy) {
      if (player.rollT <= 0 && segHitsCircle(b.px, b.pz, b.x, b.z, player.x, player.z, player.r + .2)) { damagePlayer(10, "acid"); acidSplash(player.x, 1.2, player.z); release(bullets, b, bulletPool); }
      continue;
    }
    let hit = false;
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      if (segHitsCircle(b.px, b.pz, b.x, b.z, e.x, e.z, e.r + b.r)) {
        const head = e.type !== "boss" && Math.random() < (HEAD_CHANCE[player.weapon] || .1) * (e.type === "brute" ? .4 : 1);
        e.hp -= b.damage * (head ? 2.5 : 1); e.flash = .08; shotsHit++; const sl = Math.hypot(b.vx, b.vz) || 1;
        const heavy = e.type === "brute" || e.type === "boss", kb = heavy ? .02 : player.weapon === "SHOTGUN" ? .1 : .16; e.x += b.vx / sl * kb; e.z += b.vz / sl * kb;
        if (!heavy && player.weapon === "SHOTGUN") e.stagger = Math.max(e.stagger, .18);
        bloodSpray(b.x, head ? 1.75 * e.model.baseScale : rand(1, 1.5) * e.model.baseScale, b.z, b.vx / sl, b.vz / sl, head ? 12 : 6);
        if (e.type === "brute" && !head && Math.random() < .5) sparks(b.x, 1.3, b.z);
        if (Math.random() < .25) decals.add(e.x + b.vx / sl * rand(.6, 1.4), e.z + b.vz / sl * rand(.6, 1.4), rand(.5, 1), Math.random() * 4 | 0);
        sfx("flesh", { pan: clamp((e.x - player.x) / 14, -1, 1), vol: .8 });
        release(bullets, b, bulletPool); hit = true;
        if (e.hp <= 0) killEnemy(e, b, head ? "head" : "");
        break;
      }
    }
    if (hit) continue;
  }
  // enemy AI
  for (const e of enemies) {
    const S = ENEMY[e.type], heavy = e.type === "brute" || e.type === "boss";
    e.flash = Math.max(0, e.flash - dt); e.attack = Math.max(0, e.attack - dt); e.attackCd -= dt; e.spitAnim = Math.max(0, e.spitAnim - dt * 2.2); e.stagger = Math.max(0, e.stagger - dt);
    if (!e.inside && ((Math.abs(e.x) < ARENA.x - .5 && Math.abs(e.z) < ARENA.z - .5) || dist(e.x, e.z, e.mouthX, e.mouthZ) < 1.2)) e.inside = true;
    const tx = e.inside ? player.x : e.mouthX, tz = e.inside ? player.z : e.mouthZ;
    const ex = tx - e.x, ez = tz - e.z, d = Math.hypot(ex, ez) || 1;
    const pdx = player.x - e.x, pdz = player.z - e.z, pd = Math.hypot(pdx, pdz) || 1, pan = clamp(-pdx / 14, -1, 1);
    let mx = 0, mz = 0, spd = 1;
    if (e.type === "chaser" || e.type === "runner") {
      if (e.inside && pd < e.r + player.r + .35) {
        if (e.attackCd <= 0) { e.attack = .5; e.attackCd = S.cd; sfx("snarl", { pan, vol: .7 }); }
        if (e.attack > 0 && e.attack < .3 && !e.swung) { e.swung = true; if (player.rollT <= 0) damagePlayer(S.dmg); }
        if (e.attack <= 0) e.swung = false;
        mx = ex / d * .15; mz = ez / d * .15;
      } else { mx = ex / d; mz = ez / d; }
    } else if (heavy) {
      e.chargeCd -= dt;
      if (e.windup > 0) {
        e.windup -= dt;
        if (e.windup <= 0) { e.charging = 1.15; e.chargeDir = Math.atan2(pdz, pdx); e.chargeHit = false; }
      } else if (e.charging > 0) {
        e.charging -= dt; mx = Math.cos(e.chargeDir); mz = Math.sin(e.chargeDir); spd = 3.1;
        if (Math.random() < .5) emit(SMOKE, e.x, .2, e.z, rand(.6, 1), .4, .3, .28, .26, .45, rand(-.5, .5), rand(.2, .6), rand(-.5, .5), { grow: 1, drag: 2 });
        if (!e.chargeHit && pd < e.r + player.r + .3 && player.rollT <= 0) {
          e.chargeHit = true; damagePlayer(S.dmg + 6, "charge"); player.kbx = Math.cos(e.chargeDir) * 11; player.kbz = Math.sin(e.chargeDir) * 11; shake = Math.max(shake, .8); sfx("slam", { pan, vol: .7 });
        }
        if (e.charging <= 0) e.chargeCd = rand(4, 7);
      } else if (e.inside && pd < e.r + player.r + (e.type === "boss" ? 1.6 : .7)) {
        if (e.attackCd <= 0) { e.attack = .8; e.attackCd = S.cd; e.swung = false; sfx("roar", { pan, vol: .6, pitch: e.type === "boss" ? 55 : 80, dur: .7 }); }
        if (e.attack > 0 && e.attack < .36 && !e.swung) {
          e.swung = true;
          if (e.type === "boss") bossSlam();
          else { shake = Math.max(shake, .45); sfx("slam", { pan, vol: .5 }); if (pd < e.r + player.r + 1.1 && player.rollT <= 0) { damagePlayer(S.dmg, "smash"); player.kbx = pdx / pd * 7; player.kbz = pdz / pd * 7; } }
        }
        mx = ex / d * .1; mz = ez / d * .1;
      } else if (e.inside && pd > 5 && pd < 14 && e.chargeCd <= 0 && e.attack <= 0) {
        e.windup = .8; sfx("roar", { pan, vol: .9, pitch: e.type === "boss" ? 50 : 72, dur: 1 });
      } else { mx = ex / d; mz = ez / d; }
      if (e.moving && pd < 22) { const step = Math.floor(e.walk / Math.PI); if (step !== e.lastStep) { e.lastStep = step; sfx("stomp", { pan, vol: clamp(1.2 - pd / 18, .1, 1) * (e.type === "boss" ? 1.6 : .8) }); if (e.type === "boss") shake = Math.max(shake, .12 * shakeScale); } }
    } else {
      if (!e.inside) { mx = ex / d; mz = ez / d; }
      else {
        const keep = pd > 15 ? 1 : pd < 11 ? -1 : 0;
        mx = pdx / pd * keep - pdz / pd * e.strafe * .34; mz = pdz / pd * keep + pdx / pd * e.strafe * .34;
        if (Math.random() < dt * .2) e.strafe *= -1;
        e.shoot -= dt;
        if (e.shoot <= 0 && pd < 28.8 && e.stagger <= 0) { e.spitAnim = 1; e.pendingSpit = .32; e.shoot = rand(1.9, 2.7); sfx("retch", { pan, vol: clamp(1.4 - pd / 25, .3, 1) }); }
        if (e.pendingSpit > 0) {
          e.pendingSpit -= dt;
          if (e.pendingSpit <= 0) {
            const a = Math.atan2(pdz, pdx), speed = 245 * U, sx = e.x + Math.cos(a) * .4, sz = e.z + Math.sin(a) * .4, flight = pd / speed;
            spawnBullet(sx, 1.65, sz, Math.cos(a) * speed, Math.sin(a) * speed, true, 1, .17, 2.6, (1.15 - 1.65) / flight + 1.25 * flight);
          }
        }
      }
    }
    // obstacle avoidance: if blocked for a moment, slide sideways around the cover
    if (e.detour > 0 && e.charging <= 0) { e.detour -= dt; const c = Math.cos(e.detourSide * 1.45), sn = Math.sin(e.detourSide * 1.45), nx = mx * c - mz * sn; mz = mx * sn + mz * c; mx = nx; }
    if (e.stagger > 0) { mx *= .1; mz *= .1; }
    e.ox = e.x; e.oz = e.z;
    e.x += e.kvx * dt; e.z += e.kvz * dt; const kv = Math.exp(-dt * 6); e.kvx *= kv; e.kvz *= kv;
    const ml = Math.hypot(mx, mz);
    e.moving = ml > .05;
    e.x += mx * e.speed * spd * dt; e.z += mz * e.speed * spd * dt; e.want = ml * e.speed * spd * dt;
    const want = e.charging > 0 ? e.chargeDir : e.inside || ml < .05 ? Math.atan2(pdz, pdx) : Math.atan2(mz, mx);
    e.facing += angDiff(e.facing, want) * Math.min(1, dt * (e.charging > 0 ? 3 : 7));
    e.groan -= dt;
    if (e.groan <= 0) { e.groan = rand(3, 8); if (pd < 24 && groanCooldown <= 0) { groanCooldown = .45; sfx(heavy ? "roar" : "groan", { pan, vol: clamp(1.2 - pd / 24, .15, 1) * (heavy ? .5 : 1), pitch: e.type === "ranged" ? 85 : heavy ? 70 : e.type === "runner" ? rand(150, 190) : rand(95, 140), dur: rand(.9, 1.6) }); } }
  }
  // crowd separation + world collision
  for (let i = 0; i < enemies.length; i++) {
    const a = enemies[i];
    for (let j = i + 1; j < enemies.length; j++) {
      const b = enemies[j], dx = b.x - a.x, dz = b.z - a.z, rr = a.r + b.r, d2 = dx * dx + dz * dz;
      if (d2 < rr * rr && d2 > 1e-6) {
        const d = Math.sqrt(d2), push = rr - d, wa = b.r / rr, wb = a.r / rr; // heavier bodies get pushed less
        a.x -= dx / d * push * wa; a.z -= dz / d * push * wa; b.x += dx / d * push * wb; b.z += dz / d * push * wb;
      }
    }
    if (a.inside) {
      const pdx = a.x - player.x, pdz = a.z - player.z, rr = a.r + player.r, d2 = pdx * pdx + pdz * pdz;
      if (d2 < rr * rr && player.rollT <= 0) { const d = Math.sqrt(d2) || .001; a.x = player.x + pdx / d * rr; a.z = player.z + pdz / d * rr; }
      a.x = clamp(a.x, -ARENA.x - .5, ARENA.x + .5); a.z = clamp(a.z, -ARENA.z - .5, ARENA.z + .5);
    }
    const bx = a.x, bz = a.z; pushOut(a, a.r);
    if (a.moving && a.want > 1e-4 && a.ox !== undefined) {
      const moved = Math.hypot(a.x - a.ox, a.z - a.oz);
      if (moved < a.want * .35) a.stuckT = (a.stuckT || 0) + dt; else a.stuckT = Math.max(0, (a.stuckT || 0) - dt * 2);
      if (a.stuckT > .45) { a.stuckT = 0; a.detour = rand(.9, 1.6); a.detourSide = Math.random() < .5 ? -1 : 1; }
    }
    if (a.charging > 0 && (Math.abs(a.x - bx) + Math.abs(a.z - bz)) > .05) { a.charging = 0; a.chargeCd = rand(4, 7); a.stagger = .9; shake = Math.max(shake, .35); sfx("slam", { vol: .5 }); } // slammed into cover
  }
  if (player.hp <= 0) {
    player.hp = 0; player.dead = true; player.deathT = 0; slowmo = .35; player.weapon = null;
    player.deathAnim = { model: soldier, deadT: 0, fallDir: -1 };
    sfx("hurt"); bloodSpray(player.x, 1.2, player.z, 0, 0, 20); decals.add(player.x, player.z, 2.4, 0);
    return;
  }
  if (intermission <= 0 && spawned >= plan.count && waveKills >= plan.count && enemies.length === 0 && (wave < 6 || bossSpawned)) {
    score += 500; popup("WAVE CLEAR +500", player.x, player.z, "gold");
    if (wave >= 6) { finish(true); return; }
    intermission = 5; player.hp = Math.min(player.maxHp, player.hp + 15); player.grenades = Math.min(3, player.grenades + 1);
    showToast("WAVE " + wave + " CLEARED  •  +500\n+15 HP  •  +1 GRENADE"); sfx("heal");
  }
}

function formatTime(sec) { const n = Math.floor(sec); return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0"); }
function finish(won) {
  state = won ? State.VICTORY : State.GAME_OVER;
  arenaEl.classList.remove("playing"); pointer.down = false;
  if (score > highScore) { highScore = score; try { localStorage.setItem("afterdarkBest", String(highScore)); } catch (_) {} }
  $("best").textContent = fmt(highScore); overlay.classList.remove("hidden"); startBtn.textContent = won ? "RUN IT BACK" : "RETRY RUN";
  $("statusLine").textContent = won ? "MISSION COMPLETE  •  SUNRISE ACHIEVED" : "SIGNAL LOST  •  SUBJECT OVERRUN";
  titleEl.innerHTML = won ? "SUNRISE<br><span>SECURED.</span>" : "YOU BECAME<br><span>THE HUNT.</span>";
  const acc = shotsFired ? Math.round(shotsHit / shotsFired * 100) : 0;
  messageEl.innerHTML = won ? "All six waves cleared. You survived the quarantine.<br><br>Score <b>" + fmt(score) + "</b> · Rank <span class=\"rank\">" + getRank() + "</span><br><small>" + totalKills + " infected eliminated · " + weaponsCollected + " weapons collected · " + formatTime(elapsed) + " survived</small>" :
    "The infected overran your position.<br><br>Score <b>" + fmt(score) + "</b> · Rank <span class=\"rank\">" + getRank() + "</span><br><small>Wave " + Math.min(wave, 6) + " · " + totalKills + " infected eliminated · Best " + fmt(highScore) + "</small>";
  document.querySelector(".eyebrow").textContent = won ? "TRANSMISSION // ALL CLEAR" : "TRANSMISSION // SIGNAL LOST";
  document.querySelector(".feature-row").innerHTML = [totalKills + " KILLS", headshots + " HEADSHOTS", acc + "% ACCURACY", "BEST COMBO ×" + bestCombo, grenadeKills + " BLAST KILLS", formatTime(elapsed) + " SURVIVED"].map(t => "<span class=\"feature\">" + t + "</span>").join("");
  $("banner").classList.remove("show"); $("bossBar").classList.remove("show");
  sfx(won ? "victory" : "gameover");
}
function pause() {
  if (state === State.PLAYING) {
    state = State.PAUSED; overlay.classList.remove("hidden"); arenaEl.classList.remove("playing"); titleEl.innerHTML = "TAKE A<br><span>BREATHER.</span>";
    messageEl.textContent = "The quarantine is paused. Enemies, weapon timers, and physics are frozen.";
    startBtn.textContent = "RESUME SURVIVAL"; document.querySelector(".eyebrow").textContent = "SYSTEM PAUSED";
    document.querySelector(".feature-row").innerHTML = "<span class=\"feature\">Simulation frozen</span><span class=\"feature\">Press P to resume</span>"; pointer.down = false;
  } else if (state === State.PAUSED) { state = State.PLAYING; overlay.classList.add("hidden"); arenaEl.classList.add("playing"); }
}
function resetOverlay() {
  titleEl.innerHTML = "THE NIGHT<br><span>IS HUNGRY.</span>";
  messageEl.textContent = "Six waves stand between you and sunrise. Timed weapon drops are your only advantage. Roll through attacks, shove when unarmed, and save grenades for the riot-armoured brutes. Something big comes with wave six.";
  document.querySelector(".eyebrow").textContent = "Emergency Broadcast // 06";
  document.querySelector(".feature-row").innerHTML = "<span class=\"feature\">6 escalating waves</span><span class=\"feature\">5 infected types + boss</span><span class=\"feature\">Timed weapon drops</span><span class=\"feature\">Grenades · roll · shove</span>";
  startBtn.textContent = "ENTER THE QUARANTINE";
}

// Idle infected wandering the street behind the title screen.
function spawnMenuCrowd() {
  const spots = [[-6, -3], [4, -6], [-11, 7], [9, 3], [2, 10], [-3, -12], [14, -9]];
  spots.forEach(([x, z], i) => {
    const e = obtain(enemyPool, enemyFactory), type = i === 3 ? "ranged" : "chaser";
    Object.assign(e, { active: true, type, x, z, facing: Math.random() * 6.28, flash: 0, attack: 0, spitAnim: 0, walk: Math.random() * 6, moving: i % 2 === 0, speedNorm: .5, wanderA: Math.random() * 6.28 });
    modelFor(e, type); menuCrowd.push(e);
  });
}

// ---------- per-frame visuals (runs in every state) ----------
const camLook = new THREE.Vector3(0, 1, 0), camWantPos = new THREE.Vector3(), camWantLook = new THREE.Vector3(), tmpV = new THREE.Vector3();
let fireAcc = 0, rainAcc = 0, camOverride = null, fps = 0, simSteps = 1;
function visuals(realDt, vdt) {
  clock += vdt;
  // particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vy -= p.grav * vdt; const dr = Math.exp(-p.drag * vdt); p.vx *= dr; p.vy *= p.grav ? 1 : dr; p.vz *= dr;
    p.x += p.vx * vdt; p.y += p.vy * vdt; p.z += p.vz * vdt; p.rot += p.spin * vdt; p.life -= vdt;
    if (p.floor && p.y < .03) { p.y = .03; p.vy *= -.2; p.vx *= .5; p.vz *= .5; }
    if (p.life <= 0) release(particles, p, particlePool);
  }
  // burning barrels
  fireAcc += vdt * (Q.low ? 22 : 40);
  while (fireAcc >= 1) {
    fireAcc -= 1;
    for (const f of world.fires) {
      emit(ADD, f.x + rand(-.18, .18), f.y, f.z + rand(-.18, .18), rand(.35, .8), rand(.25, .5), 3.2, rand(1, 1.6), .25, 1, rand(-.2, .2), rand(1.4, 2.6), rand(-.2, .2), { grow: -.25, drag: .5 });
      if (Math.random() < .3) emit(SMOKE, f.x + rand(-.15, .15), f.y + .9, f.z + rand(-.15, .15), rand(2.2, 3.5), .5, .07, .065, .06, .55, rand(-.2, .4), rand(.9, 1.5), rand(-.2, .2), { grow: 2.2, drag: .25, fadeIn: true });
      if (Math.random() < .08) emit(ADD, f.x, f.y + .3, f.z, rand(1, 2), .04, 4, 1.6, .3, 1, rand(-.6, .6), rand(2, 4), rand(-.6, .6), { drag: .8 });
    }
  }
  // rain splashes around the action
  if (!Q.low && state !== State.PAUSED) {
    rainAcc += vdt * 70;
    while (rainAcc >= 1) { rainAcc -= 1; emit(DROP, camLook.x + rand(-14, 14), .05, camLook.z + rand(-10, 10), .14, .05, .55, .6, .7, .45, rand(-.3, .3), rand(.8, 1.4), rand(-.3, .3), { grav: 9 }); }
  }
  // supply drop beacon
  if (pickups.length && crate.visible) {
    const p = pickups[0], blink = Math.sin(clock * 12) > 0;
    crate.userData.strobe.visible = blink; crate.userData.beam.material.opacity = .28 + Math.sin(clock * 4) * .08;
    beaconLight.position.set(p.x, 1.2, p.z); beaconLight.intensity = (blink ? 30 : 14);
    if (Math.random() < vdt * 22) emit(SMOKE, p.x + .55, .7, p.z, rand(2.5, 4), .35, .9, .22, .12, .45, rand(-.1, .3), rand(.8, 1.4), rand(-.2, .2), { grow: 1.8, drag: .3, fadeIn: true });
    if (Math.random() < vdt * 30) emit(ADD, p.x + .55, .72, p.z, .25, .25, 6, 1.4, .4, 1, rand(-.3, .3), rand(.5, 1.5), rand(-.3, .3));
    beaconT -= vdt; if (beaconT <= 0 && state === State.PLAYING) { beaconT = 1.2; sfx("beacon", { pan: clamp((p.x - player.x) / 14, -1, 1), vol: .5 }); }
  } else beaconLight.intensity = 0;
  // shell casings
  for (const c of casings) {
    if (!c.m.visible) continue;
    c.vy -= 12 * vdt; c.x += c.vx * vdt; c.y += c.vy * vdt; c.z += c.vz * vdt; c.life -= vdt;
    if (c.y < .015) { c.y = .015; c.vy *= -.35; c.vx *= .55; c.vz *= .55; }
    c.m.position.set(c.x, c.y, c.z); c.m.rotation.set(c.life * 17, c.life * 9, Math.PI / 2);
    if (c.life <= 0) c.m.visible = false;
  }
  decals.update(vdt);
  for (const m of medkits) { m.m.rotation.y += vdt * 1.4; m.m.position.y = .05 + Math.sin(clock * 3 + m.x) * .05; m.m.visible = m.life > 3 || Math.sin(clock * 16) > 0; }
  blastLight.intensity *= Math.exp(-realDt * 7);
  if (shockwave.visible) { shockT += vdt; const k = shockT / .45; shockwave.scale.setScalar(.5 + k * 7.5); shockwave.material.opacity = Math.max(0, 1 - k); if (k >= 1) shockwave.visible = false; }
  // thunderstorm: lightning flash now, thunder a moment later
  if (state !== State.PAUSED) {
    lightningT -= realDt;
    if (lightningT <= 0) { lightningT = rand(11, 24); lightningFlash = 1; thunderT = rand(.35, 1.8); }
    if (thunderT > 0) { thunderT -= realDt; if (thunderT <= 0) { sfx("thunder", { pan: rand(-.6, .6), vol: rand(.7, 1.1) }); shake = Math.max(shake, .12); } }
  }
  // characters
  for (const e of enemies) { e.model.root.position.set(e.x, 0, e.z); e.model.root.rotation.y = Math.PI / 2 - e.facing; animateZombie(e, vdt, state === State.PLAYING && e.moving, clock); }
  for (let i = corpses.length - 1; i >= 0; i--) {
    const e = corpses[i];
    if (e.fountain > 0 && vdt > 0) { e.fountain -= vdt; e.model.neck.getWorldPosition(tmpV); for (let j = 0; j < 2; j++) emit(DROP, tmpV.x, tmpV.y, tmpV.z, rand(.4, .8), rand(.03, .06), .3, 0, 0, 1, rand(-1.2, 1.2), rand(1.5, 4) * e.fountain, rand(-1.2, 1.2), { grav: 14, floor: true }); }
    if (animateDeath(e, vdt)) release(corpses, e, enemyPool);
  }
  for (const e of menuCrowd) {
    if (e.moving) { e.wanderA += vdt * .25; const sp = .5; e.x += Math.cos(e.wanderA) * sp * vdt; e.z += Math.sin(e.wanderA) * sp * vdt; e.facing = e.wanderA; }
    e.model.root.position.set(e.x, 0, e.z); e.model.root.rotation.y = Math.PI / 2 - e.facing; animateZombie(e, vdt, e.moving, clock);
  }
  if (player) {
    soldier.root.position.set(player.x, 0, player.z);
    if (!player.dead) soldier.root.rotation.y = Math.PI / 2 - player.angle;
    animateSoldier(soldier, player, vdt, clock);
  }
  // muzzle flash decay
  flashT -= vdt; if (flashT <= 0) { muzzleSprite.visible = false; muzzleLight.intensity = Math.max(0, muzzleLight.intensity - realDt * 900); }
  // flashlight follows the gun
  const playing = state !== State.MENU && player;
  if (playing && !player.dead) {
    soldier.torch.getWorldPosition(tmpV);
    flashlight.position.copy(tmpV);
    flashlight.target.position.set(player.x + Math.cos(player.angle) * 11, 0, player.z + Math.sin(player.angle) * 11);
    const flicker = player.hp < 35 && Math.random() < .06 ? .25 : 1;
    flashlight.intensity = 230 * flicker;
    laser.visible = !!player.weapon && !usingTouch && state === State.PLAYING;
    if (laser.visible) {
      const gun = soldier.guns[player.weapon]; muzzlePos.set(0, .02, gun.userData.muzzle).applyMatrix4(gun.matrixWorld);
      const pos = laser.geometry.attributes.position; pos.setXYZ(0, muzzlePos.x, muzzlePos.y, muzzlePos.z);
      pos.setXYZ(1, muzzlePos.x + Math.cos(player.angle) * 18, muzzlePos.y, muzzlePos.z + Math.sin(player.angle) * 18); pos.needsUpdate = true;
    }
  } else { flashlight.intensity = state === State.MENU ? 0 : flashlight.intensity * .9; laser.visible = false; }
  soldier.root.visible = state !== State.MENU;
  // camera: cinematic orbit on the title screen, over-the-shoulder chase in game
  if (state === State.MENU) {
    const a = clock * .05; camWantPos.set(Math.sin(a) * 17, 5.5 + Math.sin(clock * .13) * 1.2, Math.cos(a) * 17); camWantLook.set(0, 1.6, 0);
  } else {
    const lead = player.dead ? 0 : (player.weapon ? 3.6 : 2);
    camWantLook.set(player.x + Math.cos(player.angle) * lead, .9, player.z + Math.sin(player.angle) * lead);
    camWantPos.set(camWantLook.x, camWantLook.y + (player.dead ? 7 : 6.6), camWantLook.z + (player.dead ? 6.5 : 9.2));
  }
  const ck = 1 - Math.exp(-realDt * (state === State.MENU ? 1.2 : 4.5));
  camera.position.lerp(camWantPos, ck); camLook.lerp(camWantLook, ck);
  shake = Math.max(0, shake - realDt * 2.2);
  camera.lookAt(camLook);
  if (camOverride) { camera.position.set(camOverride[0], camOverride[1], camOverride[2]); camera.lookAt(camOverride[3], camOverride[4], camOverride[5]); }
  if (shake > 0 && shakeScale) { camera.position.x += rand(-shake, shake) * .35; camera.position.y += rand(-shake, shake) * .35; camera.rotation.z += rand(-shake, shake) * .02; }
  // moon shadow box follows the camera focus (snapped to texels to avoid shimmer)
  const texel = 52 / moon.shadow.mapSize.x, fx = Math.round(camLook.x / texel) * texel, fz = Math.round(camLook.z / texel) * texel;
  moon.target.position.set(fx, 0, fz); moon.position.set(fx - 14, 30, fz - 12);
  world.update(clock, vdt, camLook);
  // sunrise after victory
  if (state === State.VICTORY) dawn = Math.min(1, dawn + realDt * .2); else if (state === State.MENU) dawn = 0;
  scene.fog.color.copy(NIGHT_FOG).lerp(DAWN_FOG, dawn); scene.background.copy(scene.fog.color);
  hemi.intensity = .65 + dawn * 1.4; hemi.color.setRGB(.32 + dawn * .6, .39 + dawn * .35, .54 + dawn * .1);
  moon.intensity = 1.0 + dawn * 1.8; moon.color.setRGB(.62 + dawn * .38, .71 + dawn * .1, .9 - dawn * .35);
  if (lightningFlash > 0) {
    lightningFlash = Math.max(0, lightningFlash - realDt * 2.6);
    const f = lightningFlash > .78 || (lightningFlash > .45 && lightningFlash < .58) ? 1 : lightningFlash < .45 ? lightningFlash * .3 : .1;
    moon.intensity += f * 9; hemi.intensity += f * 2.2; scene.background.lerp(new THREE.Color(.5, .58, .75), f * .35);
  }
  scene.fog.density = .026 - dawn * .01;
  // screen grade
  damageFx = Math.max(0, damageFx - realDt * 1.6);
  grade.uniforms.uTime.value = clock; grade.uniforms.uDamage.value = damageFx;
  grade.uniforms.uLow.value = player && state !== State.MENU ? clamp((35 - player.hp) / 35, 0, 1) : 0; grade.uniforms.uDawn.value = dawn;
  for (let i = 0; i < 3; i++) layers[i].write(particles, i);
  audio.update(realDt, player ? player.hp / 100 : 1, state === State.PLAYING);
}

// ---------- HUD ----------
const pickupLabel = $("pickupLabel"), pickupArrow = $("pickupArrow"), crosshair = $("crosshair");
function hud(realDt) {
  if (!player) return;
  $("hp").textContent = Math.ceil(Math.max(0, player.hp)); $("healthBar").style.width = clamp(player.hp, 0, 100) + "%";
  $("healthBar").style.background = player.hp < 35 ? "#ff5966" : "#59e0a0";
  $("weapon").textContent = player.weapon ? player.weapon + " · " + player.ammo : "UNARMED";
  $("staminaBar").style.width = player.stamina + "%"; $("staminaBar").style.opacity = player.stamina < 30 ? .45 : 1;
  $("grenades").textContent = "GRENADES " + "●".repeat(player.grenades) + "○".repeat(Math.max(0, 3 - player.grenades));
  const mult = comboCount >= 10 ? 4 : comboCount >= 6 ? 3 : comboCount >= 3 ? 2 : 1, comboEl = $("combo");
  comboEl.textContent = comboCount >= 2 ? "COMBO " + comboCount + (mult > 1 ? "  ×" + mult : "") : ""; comboEl.classList.toggle("hot", mult > 1);
  if (boss) $("bossFill").style.width = clamp(boss.hp / boss.maxHp * 100, 0, 100) + "%";
  const banner = $("banner");
  if (state === State.PLAYING && intermission > 0) { banner.innerHTML = "WAVE " + (wave + 1) + " INCOMING<small>" + Math.ceil(intermission) + "</small>"; banner.classList.add("show"); }
  else banner.classList.remove("show");
  $("hint").classList.toggle("show", state === State.PLAYING && hintT > 0);
  if (showFps) $("fpsMeter").textContent = Math.round(fps) + " FPS";
  drawRadar();
  $("timer").textContent = player.weapon ? Math.ceil(weaponTimer) + "s" : pickups.length ? Math.ceil(pickups[0].life) + "s DROP" : Math.ceil(Math.max(0, dropTimer)) + "s";
  $("timer").style.color = !player.weapon && !pickups.length ? "#8ea0b4" : "#ffd166";
  $("wave").textContent = String(Math.min(wave, 6)).padStart(2, "0") + " / 06"; $("score").textContent = fmt(score); $("best").textContent = fmt(highScore);
  if (state === State.PLAYING) { const left = Math.max(0, wavePlan(wave).count - waveKills) + (boss ? 1 : 0); $("statusLine").textContent = intermission > 0 ? "WAVE " + wave + " CLEARED  •  CATCH YOUR BREATH" : "WAVE " + wave + "/6  •  " + left + " INFECTED REMAINING" + (player.weapon ? "" : "  •  FIND A WEAPON  •  SHOVE TO SURVIVE"); }
  // supply drop label + off-screen arrow
  if (pickups.length && state === State.PLAYING) {
    const p = pickups[0], s = toScreen(p.x, 1.6, p.z);
    const on = !s.behind && s.x > 20 && s.x < viewW - 20 && s.y > 20 && s.y < viewH - 20;
    pickupLabel.style.display = on ? "block" : "none"; pickupArrow.style.display = on ? "none" : "block";
    if (on) { pickupLabel.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%)`; pickupLabel.textContent = p.type + " · " + Math.ceil(p.life) + "s"; }
    else {
      const cx = viewW / 2, cy = viewH / 2; let dx = s.x - cx, dy = s.y - cy; if (s.behind) { dx = -dx; dy = -dy; }
      const a = Math.atan2(dy, dx), r = Math.min(cx - 34, cy - 34) / Math.max(Math.abs(Math.cos(a)) * (Math.min(cx - 34, cy - 34) / (cx - 34)), Math.abs(Math.sin(a)) * (Math.min(cx - 34, cy - 34) / (cy - 34)));
      pickupArrow.style.transform = `translate(${cx + Math.cos(a) * r}px,${cy + Math.sin(a) * r}px) translate(-50%,-50%) rotate(${a}rad)`;
    }
  } else { pickupLabel.style.display = "none"; pickupArrow.style.display = "none"; }
  for (const p of popups) {
    if (p.t <= 0) continue;
    p.t -= realDt * .8; p.y += realDt * .8;
    const s = toScreen(p.x, p.y, p.z);
    p.el.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-50%) scale(${1 + (1 - p.t) * .2})`; p.el.style.opacity = Math.min(1, p.t * 2.5);
    if (p.t <= 0) p.el.className = "popup";
  }
  crosshair.style.display = state === State.PLAYING && pointer.inside && !usingTouch ? "block" : "none";
  if (crosshair.style.display === "block") { const g = 1 + player.recoil * .6; crosshair.style.transform = `translate(${pointer.px}px,${pointer.py}px) translate(-50%,-50%) scale(${g})`; }
}

// ---------- radar ----------
const radar = $("radar"), rctx = radar.getContext("2d");
const RADAR_COL = { chaser: "#ff5c66", runner: "#ff9466", ranged: "#a6ff5c", brute: "#ffb020", boss: "#ff2a1a" };
function drawRadar() {
  const S = radar.width, R = S / 2, range = 26, g = rctx;
  g.clearRect(0, 0, S, S);
  if (state === State.MENU) return;
  g.save(); g.translate(R, R);
  g.fillStyle = "rgba(4,10,14,.72)"; g.beginPath(); g.arc(0, 0, R - 2, 0, 6.283); g.fill();
  g.strokeStyle = "rgba(120,200,160,.25)"; g.lineWidth = 2; for (const f of [.33, .66, 1]) { g.beginPath(); g.arc(0, 0, (R - 3) * f, 0, 6.283); g.stroke(); }
  const sw = clock * 2.2, grad = g.createConicGradient ? g.createConicGradient(sw - .9, 0, 0) : null;
  if (grad) { grad.addColorStop(0, "rgba(90,255,170,0)"); grad.addColorStop(.14, "rgba(90,255,170,.22)"); grad.addColorStop(.145, "rgba(90,255,170,0)"); g.fillStyle = grad; g.beginPath(); g.arc(0, 0, R - 3, 0, 6.283); g.fill(); }
  g.beginPath(); g.arc(0, 0, R - 2, 0, 6.283); g.clip();
  const toR = (x, z, clampEdge) => { let dx = (x - player.x) / range * (R - 6), dz = (z - player.z) / range * (R - 6); const l = Math.hypot(dx, dz); if (l > R - 8) { if (!clampEdge) return null; dx *= (R - 8) / l; dz *= (R - 8) / l; } return [dx, dz]; };
  for (const p of pickups) { const q = toR(p.x, p.z, true); if (q && Math.sin(clock * 10) > -.3) { g.fillStyle = "#ffd166"; g.fillRect(q[0] - 5, q[1] - 5, 10, 10); } }
  for (const m of medkits) { const q = toR(m.x, m.z, false); if (q) { g.fillStyle = "#7dffb0"; g.fillRect(q[0] - 5, q[1] - 1.5, 10, 3); g.fillRect(q[0] - 1.5, q[1] - 5, 3, 10); } }
  for (const e of enemies) {
    const q = toR(e.x, e.z, e.type === "boss"); if (!q) continue;
    const rr = e.type === "boss" ? 9 + Math.sin(clock * 8) * 2 : e.type === "brute" ? 6.5 : 4.2;
    g.fillStyle = RADAR_COL[e.type]; g.beginPath(); g.arc(q[0], q[1], rr, 0, 6.283); g.fill();
  }
  g.rotate(player.angle); g.fillStyle = "#e8f6ff"; g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, 6); g.lineTo(-3, 0); g.lineTo(-6, -6); g.fill();
  g.restore();
}

// ---------- main loop ----------
function resize() {
  const r = canvas.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
  renderer.setSize(w, h, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = w / h < 1.1 ? 58 : 45; camera.updateProjectionMatrix();
  const scale = h * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  for (const l of layers) l.setScale(scale);
  viewW = w; viewH = h;
}
const MAX_PR = Math.min(window.devicePixelRatio || 1, Q.low ? 1.3 : 1.5);
let curPR = MAX_PR, perfT = 0, perfFrames = 0;
function adaptResolution(rawDt) {
  perfT += rawDt; perfFrames++;
  if (perfT < 2.5) return;
  const f = perfFrames / perfT; perfT = 0; perfFrames = 0;
  let next = curPR;
  if (f < 45 && curPR > .6) next = Math.max(.6, curPR - .15); else if (f > 58 && curPR < MAX_PR) next = Math.min(MAX_PR, curPR + .1);
  if (next !== curPR) { curPR = next; renderer.setPixelRatio(curPR); resize(); }
}
function pollPad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  let gp = null; for (const p of pads) if (p && p.connected) { gp = p; break; }
  if (!gp) { padMove.x = padMove.z = 0; padFire = false; return; }
  const dz = v => Math.abs(v || 0) < .18 ? 0 : v, btn = i => !!(gp.buttons[i] && gp.buttons[i].pressed), edge = i => btn(i) && !padPrev[i];
  padMove.x = dz(gp.axes[0]); padMove.z = dz(gp.axes[1]);
  const ax = dz(gp.axes[2]), az = dz(gp.axes[3]);
  padFire = btn(7) || btn(5);
  if (padMove.x || padMove.z || ax || az || padFire) { padActive = true; usingTouch = false; pointer.inside = false; }
  if (player && Math.hypot(ax, az) > .3 && !player.dead) player.angle = Math.atan2(az, ax);
  if (edge(0)) { if (state === State.PLAYING) pressed.roll = true; else if (state !== State.PAUSED) { resetOverlay(); beginGame(); } }
  if (edge(1)) pressed.shove = true;
  if (edge(3) || edge(4)) pressed.nade = true;
  if (edge(9)) pause();
  padPrev = gp.buttons.map(b => b.pressed);
}
function loop(t) {
  const rawDt = (t - lastTime) / 1000 || 0, realDt = Math.min(.05, rawDt); fps = fps * .95 + (1 / Math.max(.001, rawDt)) * .05; lastTime = t;
  if (state === State.PLAYING || state === State.MENU) adaptResolution(Math.min(rawDt, .5));
  pollPad();
  const dt = realDt * slowmo;
  for (let i = 0; i < simSteps; i++) update(dt);
  visuals(realDt, state === State.PAUSED ? 0 : dt);
  hud(realDt);
  composer.render(realDt);
  requestAnimationFrame(loop);
}

// ---------- input ----------
function pointerPos(e) {
  const r = canvas.getBoundingClientRect();
  pointer.px = e.clientX - r.left; pointer.py = e.clientY - r.top;
  pointer.nx = pointer.px / r.width * 2 - 1; pointer.ny = -(pointer.py / r.height) * 2 + 1; pointer.inside = true;
}
window.addEventListener("keydown", e => {
  const code = e.code;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) e.preventDefault();
  keys[e.key.toLowerCase()] = true; keys[code.toLowerCase()] = true; usingTouch = false;
  if ((e.key.toLowerCase() === "p") && !e.repeat) pause();
  if (e.key.toLowerCase() === "r" && !e.repeat && state !== State.PLAYING && state !== State.PAUSED) { resetOverlay(); beginGame(); }
  if (code === "Space" && state === State.PLAYING) fire();
  if (!e.repeat && state === State.PLAYING) {
    if (code === "ShiftLeft" || code === "ShiftRight") pressed.roll = true;
    if (code === "KeyF") pressed.shove = true;
    if (code === "KeyG") pressed.nade = true;
  }
  padActive = false;
}, { passive: false });
window.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; keys[e.code.toLowerCase()] = false; });
window.addEventListener("blur", () => { for (const k in keys) keys[k] = false; pointer.down = false; });
canvas.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; usingTouch = false; padActive = false; pointerPos(e); });
canvas.addEventListener("pointerdown", e => {
  if (e.pointerType === "touch") { usingTouch = true; return; }
  pointerPos(e); padActive = false;
  if (e.button === 2 && state === State.PLAYING) pressed.shove = true;
  if (e.button === 0) { pointer.down = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} if (state === State.PLAYING) fire(); }
});
window.addEventListener("pointerup", () => pointer.down = false);
canvas.addEventListener("pointerleave", () => { pointer.inside = false; });
canvas.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("visibilitychange", () => { if (document.hidden && state === State.PLAYING) pause(); });
// Mobile joystick: pointer movement maps to a normalized direction.
const movePad = $("movePad"), moveKnob = $("moveKnob"), fireTouch = $("fireTouch");
function updateTouchStick(e) {
  const rect = movePad.getBoundingClientRect();
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  const maxRadius = Math.max(22, rect.width * .34);
  let dx = (e.clientX - cx) / maxRadius, dy = (e.clientY - cy) / maxRadius;
  const length = Math.hypot(dx, dy);
  if (length > 1) { dx /= length; dy /= length; }
  touchMove.x = dx; touchMove.y = dy;
  moveKnob.style.transform = "translate(calc(-50% + " + (dx * maxRadius) + "px), calc(-50% + " + (dy * maxRadius) + "px))";
}
function releaseTouchStick(e) {
  if (touchMove.pointerId !== null && e.pointerId !== touchMove.pointerId) return;
  touchMove.x = 0; touchMove.y = 0; touchMove.active = false; touchMove.pointerId = null;
  moveKnob.style.transform = "translate(-50%,-50%)";
}
movePad.addEventListener("pointerdown", e => {
  e.preventDefault(); e.stopPropagation(); usingTouch = true;
  touchMove.active = true; touchMove.pointerId = e.pointerId;
  try { movePad.setPointerCapture(e.pointerId); } catch (_) {}
  updateTouchStick(e);
});
movePad.addEventListener("pointermove", e => { if (touchMove.active && e.pointerId === touchMove.pointerId) { e.preventDefault(); updateTouchStick(e); } });
movePad.addEventListener("pointerup", releaseTouchStick);
movePad.addEventListener("pointercancel", releaseTouchStick);
movePad.addEventListener("lostpointercapture", releaseTouchStick);
fireTouch.addEventListener("pointerdown", e => {
  e.preventDefault(); e.stopPropagation(); usingTouch = true;
  mobileAutoFire = true;
  try { fireTouch.setPointerCapture(e.pointerId); } catch (_) {}
  if (state === State.PLAYING && player.weapon) fire();
});
function stopTouchFire() { mobileAutoFire = false; }
fireTouch.addEventListener("pointerup", stopTouchFire);
fireTouch.addEventListener("pointercancel", stopTouchFire);
fireTouch.addEventListener("lostpointercapture", stopTouchFire);
for (const [id, act] of [["rollTouch", "roll"], ["nadeTouch", "nade"]]) {
  $(id).addEventListener("pointerdown", e => { e.preventDefault(); e.stopPropagation(); usingTouch = true; if (state === State.PLAYING) pressed[act] = true; });
}
// settings popover
const settingsEl = $("settings");
$("settingsToggle").addEventListener("click", () => { settingsEl.hidden = !settingsEl.hidden; $("settingsToggle").setAttribute("aria-expanded", String(!settingsEl.hidden)); });
const volSlider = $("volume"); volSlider.value = safeRead("afterdarkVolume", 80); audio.setVolume(volSlider.value / 100);
volSlider.addEventListener("input", () => { audio.setVolume(volSlider.value / 100); safeWrite("afterdarkVolume", volSlider.value); });
$("shakeToggle").checked = !!shakeScale; $("shakeToggle").addEventListener("change", e => { shakeScale = e.target.checked ? 1 : 0; safeWrite("afterdarkShake", shakeScale); });
$("fpsToggle").checked = showFps; $("fpsToggle").addEventListener("change", e => { showFps = e.target.checked; safeWrite("afterdarkFps", showFps ? 1 : 0); if (!showFps) $("fpsMeter").textContent = ""; });
startBtn.addEventListener("click", () => {
  audio.init(); audio.setEnabled(soundOn); sfx("click");
  if (state === State.PAUSED) { pause(); return; }
  resetOverlay(); beginGame();
});

// ---------- boot ----------
resetPlayer(); spawnMenuCrowd();
new ResizeObserver(resize).observe(canvas); resize();
document.body.classList.add("ready");
// debugging / automated test hook (read-only snapshot)
window.__afterdark = { get state() { return state; }, get wave() { return wave; }, get enemies() { return enemies.length; }, get list() { return enemies.map(e => ({ t: e.type, x: +e.x.toFixed(1), z: +e.z.toFixed(1), in: e.inside, hp: e.hp, ch: e.charging, st: e.stagger })); }, get score() { return score; }, get player() { return player; }, begin: () => { resetOverlay(); beginGame(); }, get fps() { return Math.round(fps); }, camera: v => { camOverride = v; }, set simSteps(n) { simSteps = Math.max(1, n | 0); }, give: w => { const p = { x: player.x, z: player.z, type: w, life: 1 }; collectWeapon(p); }, nade: () => { pressed.nade = true; }, boom: (x, z) => explode(x, z), roll: () => { pressed.roll = true; }, setWave: n => { wave = n; spawned = 0; waveKills = 0; }, spawn: (x, z, type) => { spawnEnemy(type); if (x != null) { const e = enemies[enemies.length - 1]; e.x = x; e.z = z; e.inside = true; } } };
requestAnimationFrame(loop);
