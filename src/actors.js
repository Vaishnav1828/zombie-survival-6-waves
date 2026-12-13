// Characters: a jointed humanoid rig built from primitives, with
// procedural animation for walking, reaching, spitting, recoil and death.
import * as THREE from "three";
import * as T from "./textures.js";

const geoCache = new Map();
function capsule(r, len) {
  const k = "c" + r + "_" + len;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.CapsuleGeometry(r, len, 4, 10));
  return geoCache.get(k);
}
function sphere(r, w = 14, h = 10) {
  const k = "s" + r + "_" + w;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.SphereGeometry(r, w, h));
  return geoCache.get(k);
}
function box(x, y, z) {
  const k = "b" + x + "_" + y + "_" + z;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(x, y, z));
  return geoCache.get(k);
}
function group(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }
function mesh(parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = false; parent.add(m); return m;
}

// ---------- shared material library ----------
export function createActorMaterials(Q) {
  const rand = T.makeRng(4242), S = Q.low ? 128 : 256;
  const tex = c => T.toTexture(c, { srgb: true, aniso: 4 });
  const skinTones = [[.55, .58, .47], [.5, .47, .44], [.62, .6, .55], [.42, .46, .38]];
  const skins = skinTones.map(t => tex(T.skinTexture(S, rand, t, false)));
  const spitSkin = tex(T.skinTexture(S, rand, [.62, .66, .3], true));
  const shirts = [
    tex(T.clothTexture(S, rand, [.75, .72, .66], .9)), tex(T.clothTexture(S, rand, [.25, .32, .45], .6)),
    tex(T.clothTexture(S, rand, [.5, .14, .12], .5, "plaid")), tex(T.clothTexture(S, rand, [.32, .35, .22], .7)),
    tex(T.clothTexture(S, rand, [.12, .12, .13], .4)), tex(T.clothTexture(S, rand, [.55, .5, .42], .8))
  ];
  const pants = [tex(T.clothTexture(S, rand, [.18, .24, .38], .3, "denim")), tex(T.clothTexture(S, rand, [.42, .38, .28], .4)), tex(T.clothTexture(S, rand, [.1, .1, .11], .2))];
  const camo = tex(T.clothTexture(S, rand, [.34, .38, .26], 0, "camo"));
  const bruteSkin = tex(T.skinTexture(S, rand, [.5, .44, .47], false));
  const bossSkin = tex(T.skinTexture(S, rand, [.42, .3, .3], true));
  const runnerSkin = tex(T.skinTexture(S, rand, [.7, .68, .64], false));
  return { skins, spitSkin, bruteSkin, bossSkin, runnerSkin, shirts, pants, camo, rand };
}

// Builds the jointed rig. Root origin is between the feet.
function buildRig(o) {
  const root = new THREE.Group(), body = group(root, 0, 0, 0);
  const hips = group(body, 0, .96, 0);
  const pelvis = mesh(hips, capsule(.14, .18), o.pants); pelvis.rotation.z = Math.PI / 2;
  const spine = group(hips, 0, .06, 0);
  const torso = mesh(spine, capsule(.19, .32), o.shirt, 0, .3, 0); torso.scale.set(1.18, 1, .72);
  const neck = group(spine, 0, .6, 0);
  mesh(neck, capsule(.055, .06), o.skin, 0, .03, 0);
  const head = group(neck, 0, .1, 0);
  const skull = mesh(head, sphere(.125), o.skin, 0, .1, 0); skull.scale.set(.92, 1.1, 1);
  const jaw = mesh(head, box(.15, .06, .12), o.skin, 0, .0, .035);
  const eyes = [];
  for (const s of [-1, 1]) eyes.push(mesh(head, sphere(.019, 8, 6), o.eye, s * .045, .12, .108, false));
  const parts = { root, body, hips, spine, torso, neck, head, jaw, eyes };
  for (const [s, side] of [[-1, "L"], [1, "R"]]) {
    const sh = group(spine, s * .27, .5, 0); sh.rotation.order = "YXZ";
    mesh(sh, capsule(.058, .2), o.sleeves ? o.shirt : o.skin, 0, -.15, 0);
    const el = group(sh, 0, -.3, 0);
    mesh(el, capsule(.05, .2), o.forearm || o.skin, 0, -.14, 0);
    const hand = mesh(el, sphere(.055, 8, 6), o.hands || o.skin, 0, -.3, 0); hand.scale.set(1, 1.3, .7);
    const hip = group(hips, s * .11, -.04, 0);
    mesh(hip, capsule(.08, .3), o.pants, 0, -.22, 0);
    const kn = group(hip, 0, -.44, 0);
    mesh(kn, capsule(.064, .3), o.pants, 0, -.21, 0);
    mesh(kn, box(.11, .08, .26), o.shoes, 0, -.44, .05);
    parts["sh" + side] = sh; parts["el" + side] = el; parts["hip" + side] = hip; parts["kn" + side] = kn; parts["hand" + side] = hand;
  }
  return parts;
}

export function buildZombie(type, lib) {
  const r = lib.rand, ranged = type === "ranged", runner = type === "runner", boss = type === "boss", heavy = type === "brute" || boss;
  const skinMap = ranged ? lib.spitSkin : boss ? lib.bossSkin : heavy ? lib.bruteSkin : runner ? lib.runnerSkin : lib.skins[(r() * lib.skins.length) | 0];
  const skin = new THREE.MeshStandardMaterial({ map: skinMap, roughness: .72, metalness: 0, emissive: 0x000000 });
  // brutes are infected riot police: armour explains why they soak up bullets
  const shirt = type === "brute" ? new THREE.MeshStandardMaterial({ color: 0x1b2433, roughness: .55, metalness: .25, emissive: 0x000000 })
    : boss ? new THREE.MeshStandardMaterial({ map: skinMap, roughness: .7, emissive: 0x000000 })
    : new THREE.MeshStandardMaterial({ map: lib.shirts[(r() * lib.shirts.length) | 0], roughness: .95, emissive: 0x000000 });
  const pants = new THREE.MeshStandardMaterial({ map: lib.pants[heavy ? 2 : (r() * lib.pants.length) | 0], roughness: .95 });
  const shoes = new THREE.MeshStandardMaterial({ color: 0x1a1612, roughness: .8 });
  const eyeCol = ranged ? new THREE.Color(.9, 2.6, .25) : runner ? new THREE.Color(3.2, .35, .2) : heavy ? new THREE.Color(3.4, 1.3, .2) : new THREE.Color(2.2, 1.9, 1.1);
  const eye = new THREE.MeshBasicMaterial({ color: eyeCol });
  const p = buildRig({ skin, shirt, pants, shoes, eye, sleeves: type === "brute" || (!heavy && r() < .5) });
  p.mats = { skin, shirt };
  if (ranged) {
    // bloated toxic gut with glowing pustules
    const gut = mesh(p.spine, sphere(.27, 16, 12), skin, 0, .2, .1); gut.scale.set(1.1, 1, 1.05);
    const sac = new THREE.MeshStandardMaterial({ color: 0x6f8f22, emissive: new THREE.Color(.18, .5, .03), roughness: .3 });
    p.mats.sac = sac;
    for (let k = 0; k < 7; k++) {
      const a = r() * Math.PI * 1.4 - .7, y = .05 + r() * .32;
      mesh(p.spine, sphere(.025 + r() * .03, 8, 6), sac, Math.sin(a) * .27, y, .1 + Math.cos(a) * .25, false);
    }
    p.torso.scale.set(1.25, 1.05, .85);
    p.jaw.position.y = -.035; p.jaw.rotation.x = .35;
  }
  if (runner) { p.torso.scale.set(1.02, 1, .6); for (const k of ["hipL", "hipR"]) p[k].scale.set(.85, 1.04, .85); }
  if (heavy) {
    p.torso.scale.set(1.6, 1.12, 1.08); p.shL.position.x = -.37; p.shR.position.x = .37;
    p.shL.scale.set(1.55, 1.12, 1.55); p.shR.scale.set(1.55, 1.12, 1.55);
    p.hipL.scale.set(1.35, 1, 1.35); p.hipR.scale.set(1.35, 1, 1.35); p.head.scale.setScalar(.92);
    const bone = new THREE.MeshStandardMaterial({ color: 0xcfc2a8, roughness: .55 });
    const spikeGeo = new THREE.ConeGeometry(.045, .2, 6);
    for (let k = 0; k < (boss ? 9 : 4); k++) {
      const m = new THREE.Mesh(spikeGeo, bone); m.position.set((r() - .5) * .35, .2 + r() * .4, -.2); m.rotation.x = -1.1 - r() * .4; m.rotation.z = (r() - .5) * .8; m.castShadow = true; p.spine.add(m);
    }
    if (type === "brute") {
      const plate = new THREE.MeshStandardMaterial({ color: 0x10151f, roughness: .35, metalness: .6 });
      mesh(p.spine, box(.62, .42, .4), plate, 0, .34, .02);
      const helm = mesh(p.head, new THREE.SphereGeometry(.15, 14, 9, 0, Math.PI * 2, 0, Math.PI / 1.8), plate, 0, .13, 0); helm.scale.set(1, 1, 1.1);
      const visor = mesh(p.head, box(.26, .1, .04), new THREE.MeshStandardMaterial({ color: 0x0c1418, roughness: .05, metalness: .3, transparent: true, opacity: .55, envMapIntensity: 2 }), 0, .12, .14, false);
      visor.rotation.x = -.15;
      const word = T.makeCanvas(128, 32), wc = word.getContext("2d"); wc.fillStyle = "#e8e2c8"; wc.font = "bold 22px Arial"; wc.textAlign = "center"; wc.fillText("POLICE", 64, 24);
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(.36, .09), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(word), transparent: true, roughness: .8 }));
      lbl.position.set(0, .4, -.205); lbl.rotation.y = Math.PI; p.spine.add(lbl);
    }
    if (boss) {
      const magma = new THREE.MeshStandardMaterial({ color: 0x3a0a02, emissive: new THREE.Color(.9, .2, .03), roughness: .4 });
      p.mats.sac = magma;
      for (let k = 0; k < 16; k++) {
        const host = [p.spine, p.spine, p.shL, p.shR, p.hipL][k % 5], m = new THREE.Mesh(sphere(.018 + r() * .025, 8, 6), magma);
        m.position.set((r() - .5) * .4, host === p.spine ? .05 + r() * .5 : -.05 - r() * .3, (r() - .5) * .3 + (host === p.spine ? .12 : 0)); host.add(m);
      }
      p.jaw.scale.set(1.3, 1.5, 1.2); p.jaw.position.y = -.04;
    }
  }
  // hair tufts or bald patches
  if (!heavy && r() < .6) { const hair = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(.08, .3, .06 + r() * .1), roughness: .95 }); const hm = mesh(p.head, sphere(.128, 12, 8), hair, 0, .13, -.015); hm.scale.set(.95, .75, 1); }
  p.root.scale.setScalar(boss ? 1.95 : heavy ? 1.32 : ranged ? 1.06 : runner ? .94 + r() * .06 : .93 + r() * .14);
  p.baseScale = p.root.scale.x;
  // personality: every zombie moves a little differently
  p.style = { lean: ranged ? .42 : runner ? .55 : heavy ? .25 : .18 + r() * .25, tilt: heavy ? 0 : (r() - .5) * .5, limp: runner || heavy ? 0 : r() < .4 ? (r() < .5 ? -1 : 1) : 0, armDrop: runner || heavy ? null : r() < .25 ? (r() < .5 ? "L" : "R") : null, seed: r() * 100, gait: .85 + r() * .3 };
  return p;
}

// ---------- the survivor ----------
export function buildSoldier(lib) {
  const fabric = new THREE.MeshStandardMaterial({ map: lib.camo, roughness: .9 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xb98a6a, roughness: .6 });
  const gloves = new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: .7 });
  const boots = new THREE.MeshStandardMaterial({ color: 0x15120f, roughness: .6 });
  const eye = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const p = buildRig({ skin, shirt: fabric, pants: fabric, shoes: boots, eye, sleeves: true, forearm: fabric, hands: gloves });
  const gear = new THREE.MeshStandardMaterial({ color: 0x2a2d24, roughness: .75, metalness: .1 });
  const vest = mesh(p.spine, box(.46, .4, .3), gear, 0, .32, .01); vest.scale.set(1, 1, 1);
  for (let k = 0; k < 3; k++) mesh(p.spine, box(.1, .12, .07), gear, -.13 + k * .13, .24, .17);
  mesh(p.spine, box(.34, .42, .18), gear, 0, .32, -.22); // backpack
  const helmet = mesh(p.head, new THREE.SphereGeometry(.15, 16, 10, 0, Math.PI * 2, 0, Math.PI / 1.9), new THREE.MeshStandardMaterial({ color: 0x3a3f2e, roughness: .65 }), 0, .12, -.01);
  helmet.scale.set(1, .95, 1.1);
  mesh(p.head, box(.2, .05, .05), new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: .1, metalness: .5 }), 0, .14, .12); // goggles
  // weapons mount in front of the chest
  const gunMount = group(p.spine, .1, .36, .22);
  const steel = new THREE.MeshStandardMaterial({ color: 0x1c1e21, roughness: .38, metalness: .85 });
  const poly = new THREE.MeshStandardMaterial({ color: 0x24251f, roughness: .7, metalness: .1 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x5a3720, roughness: .6 });
  const guns = {};
  { const g = group(gunMount, 0, 0, 0); mesh(g, box(.07, .1, .62), steel, 0, 0, .2); mesh(g, new THREE.CylinderGeometry(.016, .016, .38, 8), steel, 0, .02, .69).rotation.x = Math.PI / 2; mesh(g, box(.05, .16, .07), poly, 0, -.11, .22); mesh(g, box(.06, .12, .26), poly, 0, -.02, -.2); mesh(g, new THREE.CylinderGeometry(.03, .03, .16, 10), steel, 0, .09, .2).rotation.x = Math.PI / 2; g.userData.muzzle = .9; guns.RIFLE = g; }
  { const g = group(gunMount, 0, 0, 0); mesh(g, box(.07, .11, .4), steel, 0, 0, .12); mesh(g, new THREE.CylinderGeometry(.018, .018, .16, 8), steel, 0, .02, .4).rotation.x = Math.PI / 2; mesh(g, box(.045, .24, .05), poly, 0, -.16, .16); mesh(g, box(.04, .04, .22), steel, 0, .02, -.16); g.userData.muzzle = .5; guns.SMG = g; }
  { const g = group(gunMount, 0, 0, 0); mesh(g, new THREE.CylinderGeometry(.026, .026, .75, 10), steel, 0, .03, .35).rotation.x = Math.PI / 2; mesh(g, new THREE.CylinderGeometry(.02, .02, .55, 8), steel, 0, -.03, .3).rotation.x = Math.PI / 2; mesh(g, box(.06, .07, .22), wood, 0, -.03, .25); mesh(g, box(.07, .1, .2), steel, 0, 0, -.02); mesh(g, box(.06, .13, .3), wood, 0, -.04, -.24); g.userData.muzzle = .74; guns.SHOTGUN = g; }
  const torch = group(gunMount, 0, -.02, .05);
  mesh(torch, new THREE.CylinderGeometry(.03, .025, .22, 10), steel, 0, 0, .06).rotation.x = Math.PI / 2;
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.03, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.5, 2.2) })); lens.position.z = .175; torch.add(lens);
  p.mats = { skin, shirt: fabric };
  p.guns = guns; p.gunMount = gunMount; p.torch = torch;
  p.style = { lean: .05, tilt: 0, limp: 0, seed: 0, gait: 1 };
  return p;
}

// ---------- animation ----------
const lerp = (a, b, t) => a + (b - a) * t;

export function animateZombie(e, dt, moving, now) {
  const p = e.model, st = p.style, kind = e.type, ranged = kind === "ranged", runner = kind === "runner", heavy = kind === "brute" || kind === "boss";
  const freq = ranged ? 5.2 : runner ? 9.5 : heavy ? 4.4 : 6.6;
  if (moving) e.walk += dt * freq * st.gait * (e.speedNorm || 1);
  const w = e.walk, s = Math.sin(w), c = Math.cos(w), t = now + st.seed;
  const amp = runner ? .85 : heavy ? .42 : .55;
  const ampL = st.limp === -1 ? .25 : amp, ampR = st.limp === 1 ? .25 : amp, mv = moving ? 1 : .15;
  p.hipL.rotation.x = s * ampL * mv; p.hipR.rotation.x = -s * ampR * mv;
  p.knL.rotation.x = Math.max(0, -c) * (runner ? 1.3 : .9) * mv + .08; p.knR.rotation.x = Math.max(0, c) * (runner ? 1.3 : .9) * mv + .08;
  p.body.position.y = Math.abs(c) * (heavy ? .08 : .05) * mv - (st.limp ? Math.max(0, s * st.limp) * .05 : 0);
  p.body.rotation.z = s * (heavy ? .1 : .07) * mv + st.tilt * .25 + Math.sin(t * .9) * .03;
  const spit = e.spitAnim || 0, stag = e.stagger || 0, wind = e.windup || 0;
  p.spine.rotation.x = st.lean + Math.sin(w * .5) * .06 * mv + Math.sin(t * 1.3) * .03 - spit * .55 + (e.charging ? .35 : 0) - stag * 1.1 - wind * .5;
  p.neck.rotation.set(.25 - spit * .5 - wind * .6 + Math.sin(t * 2.1) * .08, Math.sin(t * .7) * .2, st.tilt + Math.sin(t * 1.7) * .1);
  p.jaw.rotation.x = (ranged ? .3 : .1) + Math.max(0, Math.sin(t * 3.3)) * .25 + spit * .5 + wind * .7;
  if (heavy) {
    let arm = -.4 + s * .25 * mv;
    if (e.attack > 0) { const k = 1 - e.attack / .8; arm = k < .55 ? lerp(-.4, -2.9, k / .55) : lerp(-2.9, -.35, (k - .55) / .45); }
    p.shL.rotation.set(arm, 0, -.25 - wind * 1.1); p.shR.rotation.set(e.attack > 0 ? arm : -.4 - s * .25 * mv, 0, .25 + wind * 1.1);
    p.elL.rotation.x = -.35; p.elR.rotation.x = -.35;
  } else if (runner) {
    const lunge = e.attack > 0 ? Math.sin(e.attack * 18) * .6 : 0;
    p.shL.rotation.set(e.attack > 0 ? -1.4 + lunge : s * .9 * mv - .25, .1, -.1); p.shR.rotation.set(e.attack > 0 ? -1.3 - lunge : -s * .9 * mv - .25, -.1, .1);
    p.elL.rotation.x = e.attack > 0 ? -.2 : -1.3; p.elR.rotation.x = e.attack > 0 ? -.2 : -1.3;
  } else if (!ranged) {
    const swipe = e.attack > 0 ? Math.sin(e.attack * 18) * .6 : 0;
    p.shL.rotation.set(st.armDrop === "L" ? .2 + s * .2 : -1.35 + Math.sin(t * 2.3) * .15 + swipe, .12 + swipe * .4, -.08);
    p.shR.rotation.set(st.armDrop === "R" ? .2 - s * .2 : -1.25 + Math.sin(t * 2.6 + 1) * .15 - swipe, -.12 + swipe * .4, .08);
    p.elL.rotation.x = st.armDrop === "L" ? -.1 : -.25; p.elR.rotation.x = st.armDrop === "R" ? -.1 : -.3;
  } else {
    p.shL.rotation.set(-s * .35 * mv - spit * .8, 0, -.25); p.shR.rotation.set(s * .35 * mv - spit * .8, 0, .25);
    p.elL.rotation.x = -.4; p.elR.rotation.x = -.4;
  }
  if (p.mats.sac) p.mats.sac.emissiveIntensity = 1 + spit * 6 + wind * 3 + Math.sin(t * 4) * .4;
  // hit flash
  const f = Math.max(0, e.flash) * 9;
  p.mats.skin.emissive.setRGB(f * .9, f * .15, f * .08); p.mats.shirt.emissive.setRGB(f * .5, f * .08, f * .05);
}

export function animateDeath(e, dt) {
  const p = e.model;
  e.deadT += dt;
  const k = Math.min(1, e.deadT / .65), ease = k < 1 ? k * k * (3 - 2 * k) : 1;
  const bounce = k >= 1 ? Math.max(0, Math.sin((e.deadT - .65) * 14) * Math.exp(-(e.deadT - .65) * 9)) * .12 : 0;
  p.body.rotation.x = e.fallDir * (Math.PI / 2 - .06) * ease - bounce * e.fallDir;
  p.body.position.y = .08 * ease;
  p.spine.rotation.x = lerp(p.spine.rotation.x, e.fallDir * -.15, dt * 6);
  p.shL.rotation.x = lerp(p.shL.rotation.x, e.fallDir > 0 ? -2.6 : .4, dt * 5); p.shR.rotation.x = lerp(p.shR.rotation.x, e.fallDir > 0 ? -2.4 : 1.4, dt * 5);
  p.shL.rotation.z = lerp(p.shL.rotation.z, -.9, dt * 4); p.shR.rotation.z = lerp(p.shR.rotation.z, .7, dt * 4);
  p.knL.rotation.x = lerp(p.knL.rotation.x, .5, dt * 5); p.knR.rotation.x = lerp(p.knR.rotation.x, .1, dt * 5);
  p.neck.rotation.z = lerp(p.neck.rotation.z, .6, dt * 4);
  p.mats.skin.emissive.setRGB(0, 0, 0); p.mats.shirt.emissive.setRGB(0, 0, 0);
  if (p.mats.sac) p.mats.sac.emissiveIntensity = Math.max(0, 1 - e.deadT * .5);
  // thrown by an explosion: ballistic flight until the body lands
  if (e.fly) {
    e.fvy -= 18 * dt; p.root.position.x += e.fvx * dt; p.root.position.z += e.fvz * dt; p.root.position.y += e.fvy * dt;
    p.body.rotation.y += e.fspin * dt;
    if (p.root.position.y <= 0) { p.root.position.y = 0; e.fly = false; }
  } else if (e.deadT > 3.6) p.root.position.y -= dt * .45; // sink into the street
  return p.root.position.y < -.8 * (p.baseScale || 1);
}

export function resetPose(p) {
  for (const key of ["body", "hips", "spine", "neck", "shL", "shR", "elL", "elR", "hipL", "hipR", "knL", "knR"]) p[key].rotation.set(0, 0, 0);
  p.body.position.set(0, 0, 0); p.root.position.y = 0; p.head.visible = true;
}

export function animateSoldier(p, pl, dt, now) {
  if (pl.dead) { animateDeath(pl.deathAnim, dt); return; }
  const moving = pl.moveAmt > .1;
  pl.walk += dt * 9 * pl.moveAmt;
  const s = Math.sin(pl.walk), c = Math.cos(pl.walk);
  // legs swing relative to the direction of travel vs facing
  const rel = moving ? Math.cos(pl.moveDir - pl.angle) : 1, side = moving ? Math.sin(pl.moveDir - pl.angle) : 0;
  const amp = .6 * pl.moveAmt;
  p.hipL.rotation.set(s * amp * rel, 0, s * amp * side * .4); p.hipR.rotation.set(-s * amp * rel, 0, -s * amp * side * .4);
  p.knL.rotation.x = Math.max(0, -c) * 1.0 * pl.moveAmt + .05; p.knR.rotation.x = Math.max(0, c) * 1.0 * pl.moveAmt + .05;
  p.body.position.y = Math.abs(c) * .05 * pl.moveAmt;
  const breathe = Math.sin(now * 2.2) * .015;
  p.spine.rotation.x = .06 + breathe - pl.recoil * .25;
  p.spine.rotation.y = 0;
  p.neck.rotation.set(-.05, 0, 0);
  const armed = !!pl.weapon;
  for (const k in p.guns) p.guns[k].visible = pl.weapon === k;
  p.gunMount.position.z = .22 - pl.recoil * .09;
  p.torch.position.set(armed ? .06 : 0, armed ? -.04 : 0, armed ? .02 : .05);
  // arms: rifle hold when armed, flashlight forward when not
  p.shR.rotation.set(-1.15, -.1, 0); p.elR.rotation.x = -.5;
  if (armed) { p.shL.rotation.set(-1.25 - pl.recoil * .2, .55, 0); p.elL.rotation.x = -.45; p.shR.rotation.set(-1.0 - pl.recoil * .2, -.12, 0); p.elR.rotation.x = -.9; }
  else { p.shL.rotation.set(-s * .5 * pl.moveAmt + .05, 0, -.08); p.elL.rotation.x = -.25; }
  p.hips.rotation.x = 0;
  if (pl.shoveT > 0) { const k = pl.shoveT / .3; p.shL.rotation.set(-1.55, .3, 0); p.shR.rotation.set(-1.55, -.3, 0); p.elL.rotation.x = p.elR.rotation.x = -1.3 * k; p.spine.rotation.x = .3 * (1 - k); }
  if (pl.throwT > 0) { const k = 1 - pl.throwT / .4; p.shR.rotation.set(lerp(-2.9, -.8, k), -.2, .2); p.elR.rotation.x = -.4 * (1 - k); p.spine.rotation.x = lerp(-.2, .3, k); }
  if (pl.rollT > 0) {
    const k = 1 - pl.rollT / .42;
    p.hips.rotation.x = k * Math.PI * 2; p.body.position.y = -Math.sin(k * Math.PI) * .45;
    p.knL.rotation.x = p.knR.rotation.x = 1.9; p.hipL.rotation.x = p.hipR.rotation.x = -1.4;
    p.shL.rotation.set(-2, 0, 0); p.shR.rotation.set(-2, 0, 0); p.elL.rotation.x = p.elR.rotation.x = -1.4;
  }
}
