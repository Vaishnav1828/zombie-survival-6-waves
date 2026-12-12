// The quarantine zone: a rain-soaked city intersection at night.
// Builds geometry, lighting, props and ambient effects, and returns the
// collision data (circles + boxes) that the gameplay code uses.
import * as THREE from "three";
import * as T from "./textures.js";

export const ARENA = { x: 29, z: 19.5 };        // playable half-extents (metres)
export const ROAD = 7;                          // road half-width

export function buildWorld(scene, renderer, Q) {
  const rand = T.makeRng(1337);
  const aniso = Math.min(Q.low ? 4 : 8, renderer.capabilities.getMaxAnisotropy());
  const circles = [], boxes = [], updaters = [];
  const S = Q.low ? 512 : 1024, M = Q.low ? 256 : 512;

  // ---------- environment map for wet reflections ----------
  {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x05070b);
    const glow = (c, x, y, z, s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s * .4, s), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); envScene.add(m); };
    glow(new THREE.Color(6, 3.2, 1.2), 4, 3, 4, 1.4); glow(new THREE.Color(6, 3.2, 1.2), -5, 3, -3, 1.2);
    glow(new THREE.Color(.25, .35, .6), 0, 9, 0, 12); glow(new THREE.Color(2, .5, .2), -6, 1, 6, 2);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    scene.environmentIntensity = 0.45;
    pmrem.dispose();
  }

  // ---------- materials ----------
  const asphalt = T.asphaltTextures(S, rand);
  const groundMat = new THREE.MeshStandardMaterial({
    map: T.toTexture(asphalt.map, { srgb: true, repeat: [16, 16], aniso }),
    roughnessMap: T.toTexture(asphalt.roughnessMap, { repeat: [16, 16], aniso }),
    normalMap: T.toTexture(asphalt.normalMap, { repeat: [16, 16], aniso }),
    normalScale: new THREE.Vector2(1.2, 1.2), roughness: 1, metalness: 0, envMapIntensity: 1.4
  });
  const conc = T.concreteTextures(M, rand, 4);
  const concreteMat = (rep) => new THREE.MeshStandardMaterial({
    map: T.toTexture(conc.map, { srgb: true, repeat: rep, aniso }), roughnessMap: T.toTexture(conc.roughnessMap, { repeat: rep, aniso }),
    normalMap: T.toTexture(conc.normalMap, { repeat: rep, aniso }), roughness: 1, envMapIntensity: .8
  });
  const grime = T.toTexture(T.grimeTexture(256, rand), { srgb: true, aniso });
  const metal = (color, rough = .55, metalness = .5) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness, map: grime });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: .9 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: .5, metalness: .7 });

  // ---------- ground ----------
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // sidewalks (four corner blocks)
  const sideMat = concreteMat([1, 1]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const w = 60, d = 60, geo = new THREE.PlaneGeometry(w, d);
    const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 6, uv.getY(i) * d / 6);
    const m = new THREE.Mesh(geo, sideMat); m.rotation.x = -Math.PI / 2;
    m.position.set(sx * (ROAD + 0.3 + w / 2), 0.025, sz * (ROAD + 0.3 + d / 2)); m.receiveShadow = true; scene.add(m);
    // curbs
    const curbMat = concreteMat([8, .3]);
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.12, 0.3), curbMat); c1.position.set(sx * (ROAD + 0.15 + w / 2), 0.06, sz * (ROAD + 0.15)); c1.receiveShadow = true; scene.add(c1);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, d + 0.3), curbMat); c2.position.set(sx * (ROAD + 0.15), 0.06, sz * (ROAD + 0.15 + d / 2)); c2.receiveShadow = true; scene.add(c2);
  }

  // ---------- road paint ----------
  const paintW = T.toTexture(T.paintTexture(256, 64, rand), { srgb: true, aniso });
  const paintY = T.toTexture(T.paintTexture(256, 64, rand, "232,178,40"), { srgb: true, aniso });
  const paint = (tex, x, z, len, wid, rotY) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, wid), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.rotation.set(-Math.PI / 2, 0, rotY); m.position.set(x, 0.012, z); m.receiveShadow = true; scene.add(m);
  };
  for (const s of [-1, 1]) {
    // double yellow centre lines
    paint(paintY, s * 35, -0.14, 54, 0.12, 0); paint(paintY, s * 35, 0.14, 54, 0.12, 0);
    paint(paintY, -0.14, s * 35, 54, 0.12, Math.PI / 2); paint(paintY, 0.14, s * 35, 54, 0.12, Math.PI / 2);
    for (let k = 0; k < 9; k++) { // dashed lane dividers
      const d = 10 + k * 5.5;
      paint(paintW, s * d, 3.5, 2.6, .12, 0); paint(paintW, s * d, -3.5, 2.6, .12, 0);
      paint(paintW, 3.5, s * d, 2.6, .12, Math.PI / 2); paint(paintW, -3.5, s * d, 2.6, .12, Math.PI / 2);
    }
    // zebra crossings
    for (let k = -5; k <= 5; k++) {
      paint(paintW, s * 8.6, k * 1.2, 2.4, .55, 0);
      paint(paintW, k * 1.2, s * 8.6, 2.4, .55, Math.PI / 2);
    }
    // stop lines
    paint(paintW, s * 7.2, s * 3.5, 0.35, 6.4, 0); paint(paintW, -s * 3.5, s * 7.2, 0.35, 6.4, Math.PI / 2);
  }

  // ---------- ground detail: manholes, oil, skid marks, old blood ----------
  {
    const manTex = T.makeCanvas(128, 128), mc = manTex.getContext("2d");
    mc.fillStyle = "#1c1d1f"; mc.beginPath(); mc.arc(64, 64, 62, 0, 7); mc.fill();
    mc.strokeStyle = "#323438"; mc.lineWidth = 5; mc.beginPath(); mc.arc(64, 64, 56, 0, 7); mc.stroke();
    mc.lineWidth = 3; for (let k = -40; k <= 40; k += 12) { mc.beginPath(); mc.moveTo(64 + k, 20); mc.lineTo(64 + k, 108); mc.stroke(); }
    const manMat = new THREE.MeshStandardMaterial({ map: T.toTexture(manTex, { srgb: true }), transparent: true, roughness: .45, metalness: .7, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
    for (const [x, z] of [[-3, 9.5], [12, 2.5], [-1.5, -21], [-16, -2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), manMat); m.rotation.x = -Math.PI / 2; m.position.set(x, .014, z); m.receiveShadow = true; scene.add(m); }
    const stain = (rgb, alpha, x, z, sx, sz, rough) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshStandardMaterial({ map: T.toTexture(T.splatTexture(128, rand, rgb, alpha), { srgb: true }), transparent: true, roughness: rough, envMapIntensity: .25, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      m.rotation.set(-Math.PI / 2, 0, rand() * 6); m.position.set(x, .016, z); m.receiveShadow = true; scene.add(m);
    };
    for (const [x, z] of [[-13, 4.5], [15, -1.5], [5.5, -4.5], [-6, 12], [20, 4]]) stain([12, 12, 14], .7, x, z, 2.6, 2.2, .45);
    for (const [x, z] of [[-4.5, 6], [8, -10], [-18, -6.5], [17, 16], [-22, 14.5], [2, 14]]) stain([62, 4, 4], .85, x, z, 1.8 + rand() * 1.5, 1.5 + rand(), .5);
    const skidTex = T.makeCanvas(64, 512), sc = skidTex.getContext("2d");
    for (let y = 0; y < 512; y++) { sc.fillStyle = `rgba(5,5,5,${(.25 + Math.random() * .35) * Math.sin(y / 512 * Math.PI)})`; sc.fillRect(8 + Math.random() * 3, y, 14, 1); sc.fillRect(42 + Math.random() * 3, y, 14, 1); }
    const skidMat = new THREE.MeshStandardMaterial({ map: T.toTexture(skidTex, { srgb: true }), transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const [x, z, r, l] of [[-10, 1.5, 1.2, 9], [11, -4, -.4, 7], [2, -9, .5, 8]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.8, l), skidMat); m.rotation.set(-Math.PI / 2, 0, r); m.position.set(x, .015, z); scene.add(m); }
  }

  // ---------- buildings ----------
  const facadeStyles = [
    { wall: [128, 62, 48], brick: true, trim: "#9c9182", lit: .16, pipe: true },
    { wall: [150, 140, 122], brick: false, trim: "#5a5650", lit: .12 },
    { wall: [92, 78, 70], brick: true, trim: "#7c756b", lit: .2 },
    { wall: [110, 118, 120], brick: false, trim: "#3b3e40", lit: .1, pipe: true }
  ];
  const facadeMats = facadeStyles.map((st, i) => {
    const f = T.facadeTextures(Q.low ? 256 : 512, T.makeRng(90 + i), st);
    return new THREE.MeshStandardMaterial({
      map: T.toTexture(f.map, { srgb: true, aniso }), emissiveMap: T.toTexture(f.emissiveMap, { srgb: true, aniso }),
      emissive: new THREE.Color(1.6, 1.4, 1.2), roughnessMap: T.toTexture(f.roughnessMap, { aniso }),
      normalMap: T.toTexture(f.normalMap, { aniso }), roughness: 1, metalness: 0.05, envMapIntensity: 1.2
    });
  });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: .95, map: grime });
  const plinthMat = concreteMat([4, .5]);
  function building(cx, cz, w, d, h, style) {
    const geo = new THREE.BoxGeometry(w, h, d), uv = geo.attributes.uv;
    // world-scale UVs: one facade tile = 12 m x 7 m
    const faceSize = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
      const i = f * 4 + v; uv.setXY(i, uv.getX(i) * faceSize[f][0] / 12, uv.getY(i) * faceSize[f][1] / 7);
    }
    const fm = facadeMats[style % facadeMats.length];
    const m = new THREE.Mesh(geo, [fm, fm, roofMat, roofMat, fm, fm]);
    m.position.set(cx, h / 2, cz); m.castShadow = true; m.receiveShadow = true; scene.add(m);
    const pl = new THREE.Mesh(new THREE.BoxGeometry(w + .25, 1.1, d + .25), plinthMat); pl.position.set(cx, .55, cz); pl.receiveShadow = true; scene.add(pl);
    // parapet + rooftop clutter for a believable skyline
    const par = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .6, d + .3), roofMat); par.position.set(cx, h + .3, cz); scene.add(par);
    if (rand() < .7) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.2, 12), metal(0x4a4036, .8, .3)); t.position.set(cx + (rand() - .5) * w * .5, h + 1.7, cz + (rand() - .5) * d * .5); t.castShadow = true; scene.add(t); }
    boxes.push({ minX: cx - w / 2 - .4, maxX: cx + w / 2 + .4, minZ: cz - d / 2 - .4, maxZ: cz + d / 2 + .4 });
  }
  let style = 0;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    building(sx * 21, sz * 31, 24, 18, 14 + rand() * 14, style++);
    building(sx * 43, sz * 23, 20, 30, 16 + rand() * 16, style++);
    building(sx * 43, sz * 50, 20, 22, 20 + rand() * 12, style++);
    building(sx * 21, sz * 52, 24, 22, 18 + rand() * 14, style++);
  }
  // distant blocks closing the road ends
  building(0, -78, 40, 14, 26, 1); building(0, 78, 40, 14, 22, 2); building(-80, 0, 14, 40, 24, 3); building(80, 0, 14, 40, 20, 0);

  // ---------- street lamps ----------
  const lamps = [];
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2b2e31, roughness: .5, metalness: .8 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 5.2, 2.2) });
  const glowTex = T.toTexture(T.radialTexture(128, "rgba(255,190,110,.9)", "rgba(255,140,60,0)"), {});
  const lampSpots = [[-8.4, -8.4], [8.4, 8.4], [8.4, -8.4], [-8.4, 8.4]];
  lampSpots.forEach(([x, z], i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.09, .14, 7, 10), poleMat); pole.position.y = 3.5; pole.castShadow = true; g.add(pole);
    const ang = Math.atan2(-z, -x);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, .08, .08), poleMat); arm.position.set(Math.cos(ang) * 1.05, 6.9, Math.sin(ang) * 1.05); arm.rotation.y = -ang; g.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(.7, .16, .32), poleMat); head.position.set(Math.cos(ang) * 2.1, 6.85, Math.sin(ang) * 2.1); head.rotation.y = -ang; g.add(head);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(.5, .04, .22), bulbMat.clone()); bulb.position.copy(head.position); bulb.position.y -= .1; bulb.rotation.y = -ang; g.add(bulb);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .55 }));
    halo.scale.set(3.4, 3.4, 1); halo.position.copy(bulb.position); g.add(halo);
    const hx = x + Math.cos(ang) * 2.1, hz = z + Math.sin(ang) * 2.1;
    const lamp = { bulb, halo, light: null, base: 1, flicker: i === 2, t: 0 };
    if (!Q.low || i < 2) {
      const sl = new THREE.SpotLight(0xffa860, 75, 24, 0.95, .7, 2);
      sl.position.set(hx, 6.7, hz); sl.target.position.set(hx + Math.cos(ang) * 1.5, 0, hz + Math.sin(ang) * 1.5);
      sl.castShadow = false; if (sl.castShadow) { sl.shadow.mapSize.set(1024, 1024); sl.shadow.bias = -0.0006; sl.shadow.camera.near = 1; sl.shadow.camera.far = 20; }
      scene.add(sl, sl.target); lamp.light = sl;
    }
    lamps.push(lamp); circles.push({ x, z, r: .3 });
  });
  updaters.push((t, dt) => {
    for (const l of lamps) {
      if (!l.flicker) continue;
      l.t -= dt;
      if (l.t <= 0) { l.base = Math.random() < .35 ? Math.random() * .2 : 1; l.t = l.base < .5 ? .04 + Math.random() * .12 : .2 + Math.random() * 2.4; }
      if (l.light) l.light.intensity = 75 * l.base;
      l.bulb.material.color.setRGB(9 * l.base + .1, 5.2 * l.base + .05, 2.2 * l.base); l.halo.material.opacity = .55 * l.base;
    }
  });

  // ---------- vehicles ----------
  function car(color, x, z, rotY, opts = {}) {
    const g = new THREE.Group(), body = opts.burnt ? new THREE.MeshStandardMaterial({ color: 0x0d0c0b, roughness: .95, metalness: .3, map: grime }) : metal(color, .45, .55);
    const prof = new THREE.Shape();
    prof.moveTo(-2.2, .32); prof.lineTo(2.15, .32); prof.quadraticCurveTo(2.32, .34, 2.3, .62); prof.lineTo(2.2, .86);
    prof.lineTo(1.25, .98); prof.lineTo(-1.95, 1.02); prof.lineTo(-2.25, .9); prof.lineTo(-2.25, .45); prof.lineTo(-2.2, .32);
    const lower = new THREE.Mesh(new THREE.ExtrudeGeometry(prof, { depth: 1.7, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }), body);
    lower.position.z = -.85; lower.castShadow = lower.receiveShadow = true; g.add(lower);
    const cab = new THREE.Shape();
    cab.moveTo(1.2, .98); cab.lineTo(.55, 1.5); cab.lineTo(-1.05, 1.52); cab.lineTo(-1.75, 1.02); cab.lineTo(1.2, .98);
    const glass = new THREE.MeshStandardMaterial({ color: 0x0a0d10, roughness: .18, metalness: .5, envMapIntensity: 1 });
    if (opts.broken) glass.color.set(0x020202);
    const cabin = new THREE.Mesh(new THREE.ExtrudeGeometry(cab, { depth: 1.46, bevelEnabled: true, bevelSize: .05, bevelThickness: .04, bevelSegments: 2 }), glass);
    cabin.position.z = -.73; cabin.castShadow = true; g.add(cabin);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.5, .06, 1.5), body); roof.position.set(-.25, 1.55, 0); roof.castShadow = true; g.add(roof);
    const pillar = new THREE.BoxGeometry(.08, .55, 1.52);
    for (const px of [.85, -1.4]) { const p = new THREE.Mesh(pillar, body); p.position.set(px, 1.25, 0); p.rotation.z = px > 0 ? -.75 : .6; g.add(p); }
    const wheelGeo = new THREE.CylinderGeometry(.36, .36, .26, 18), rimGeo = new THREE.CylinderGeometry(.2, .2, .27, 10);
    const rim = new THREE.MeshStandardMaterial({ color: 0x8a8d90, roughness: .35, metalness: .9 });
    for (const wx of [1.38, -1.38]) for (const wz of [.82, -.82]) {
      const w = new THREE.Mesh(wheelGeo, rubber); w.rotation.x = Math.PI / 2; w.position.set(wx, .36, wz); w.castShadow = true; g.add(w);
      const r = new THREE.Mesh(rimGeo, rim); r.rotation.x = Math.PI / 2; r.position.copy(w.position); g.add(r);
    }
    const hl = new THREE.MeshStandardMaterial({ color: opts.lights ? 0xfff1cc : 0x4a4740, emissive: new THREE.Color(opts.lights ? 3 : 0, opts.lights ? 2.6 : 0, opts.lights ? 1.8 : 0), roughness: .5, envMapIntensity: .3 });
    const tl = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: new THREE.Color(opts.lights ? 2.2 : .3, 0, 0), roughness: .3 });
    for (const s of [-.6, .6]) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(.05, .14, .32), s > 0 || !opts.broken ? hl : darkMetal); h.position.set(2.33, .72, s); g.add(h);
      const t = new THREE.Mesh(new THREE.BoxGeometry(.05, .14, .3), tl); t.position.set(-2.32, .78, s); g.add(t);
    }
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(.12, .18, 1.75), darkMetal); bumper.position.set(2.36, .42, 0); g.add(bumper);
    const bumper2 = bumper.clone(); bumper2.position.x = -2.32; g.add(bumper2);
    g.position.set(x, 0, z); g.rotation.y = rotY; if (opts.tilt) g.rotation.z = opts.tilt;
    scene.add(g);
    for (const off of [-1.15, 1.15]) circles.push({ x: x + Math.cos(-rotY) * off, z: z + Math.sin(-rotY) * off, r: 1.2 });
    return g;
  }
  car(0x5b1414, -14, 2.8, .35, { broken: true, tilt: .03 });
  car(0x24323c, 15.5, -3.2, 2.7);
  car(0x6f6a5c, -3.5, -14.5, 1.45, { broken: true });
  car(0x1a1a1c, 22, 14.8, -.2);
  car(0x3a4a2a, -24, -8, -1.2, { broken: true });
  car(0x151515, 4.5, -5.5, .75, { broken: true, burnt: true, tilt: -.04 });
  car(0x2c3e57, -9.5, -15.5, 2.9);
  car(0x6d1f1f, 25, 10.5, 1.65, { broken: true });
  // police cruiser with working light bar
  const police = car(0xd8d8d8, 9.5, 12.4, -2.55, { lights: true });
  const doorStripe = new THREE.Mesh(new THREE.BoxGeometry(2.4, .3, 1.78), new THREE.MeshStandardMaterial({ color: 0x0c1430, roughness: .5, metalness: .4 }));
  doorStripe.position.set(-.1, .62, 0); police.add(doorStripe);
  const barRed = new THREE.MeshStandardMaterial({ color: 0x330000, emissive: new THREE.Color(0, 0, 0) });
  const barBlue = new THREE.MeshStandardMaterial({ color: 0x000833, emissive: new THREE.Color(0, 0, 0) });
  const bR = new THREE.Mesh(new THREE.BoxGeometry(.28, .12, .55), barRed); bR.position.set(-.25, 1.64, .3); police.add(bR);
  const bB = new THREE.Mesh(new THREE.BoxGeometry(.28, .12, .55), barBlue); bB.position.set(-.25, 1.64, -.3); police.add(bB);
  const policeLight = new THREE.PointLight(0xff0000, 0, 14, 1.8); policeLight.position.set(9.5, 2.2, 12.4); scene.add(policeLight);
  updaters.push((t) => {
    const phase = (t * 2.4) % 1, red = phase < .5, strobe = (Math.sin(t * 40) > 0) ? 1 : .25;
    barRed.emissive.setRGB(red ? 14 * strobe : 0, 0, 0); barBlue.emissive.setRGB(0, red ? 0 : 1.2 * strobe, red ? 0 : 14 * strobe);
    policeLight.color.set(red ? 0xff1010 : 0x1840ff); policeLight.intensity = 22 * strobe;
  });

  // ---------- concrete jersey barriers ----------
  const barrierShape = new THREE.Shape();
  barrierShape.moveTo(-.32, 0); barrierShape.lineTo(.32, 0); barrierShape.lineTo(.3, .12); barrierShape.lineTo(.12, .32); barrierShape.lineTo(.1, .82); barrierShape.lineTo(-.1, .82); barrierShape.lineTo(-.12, .32); barrierShape.lineTo(-.3, .12);
  const barrierGeo = new THREE.ExtrudeGeometry(barrierShape, { depth: 3, bevelEnabled: false }); barrierGeo.translate(0, 0, -1.5);
  const barrierMat = concreteMat([.5, .5]);
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xb3261e, roughness: .7, map: grime });
  function barrier(x, z, rot) {
    const g = new THREE.Group(), m = new THREE.Mesh(barrierGeo, barrierMat); m.castShadow = m.receiveShadow = true; g.add(m);
    const s = new THREE.Mesh(new THREE.BoxGeometry(.205, .12, 2.6), stripeMat); s.position.y = .62; g.add(s);
    g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
    for (const off of [-1, 0, 1]) circles.push({ x: x + Math.sin(rot) * off, z: z + Math.cos(rot) * off, r: .45 });
  }
  barrier(-21, -11, .1); barrier(-17.8, -11.4, -.05); barrier(20, -12.5, 1.2); barrier(-6, 17.5, 1.6); barrier(-2.7, 17.3, 1.5);
  barrier(26.5, 3, .05); barrier(-27, 9, -.1);

  // ---------- sandbag checkpoint ----------
  const bagGeo = new THREE.SphereGeometry(1, 10, 7), bagMat = new THREE.MeshStandardMaterial({ color: 0x8a7a55, roughness: .95, map: grime });
  const bags = new THREE.InstancedMesh(bagGeo, bagMat, 60); bags.castShadow = bags.receiveShadow = true;
  const dummy = new THREE.Object3D(); let bi = 0;
  const bagCenter = [19, 10];
  for (let row = 0; row < 3; row++) for (let k = 0; k < 14 && bi < 60; k++) {
    const a = -Math.PI * .9 + k * (Math.PI * .85 / 13) + (row % 2) * .03;
    const r = 2.6 - row * .05;
    dummy.position.set(bagCenter[0] + Math.cos(a) * r, .14 + row * .24, bagCenter[1] + Math.sin(a) * r);
    dummy.rotation.set(0, -a + (rand() - .5) * .2, (rand() - .5) * .1); dummy.scale.set(.3, .14, .52);
    dummy.updateMatrix(); bags.setMatrixAt(bi++, dummy.matrix);
    if (row === 0 && k % 2 === 0) circles.push({ x: dummy.position.x, z: dummy.position.z, r: .5 });
  }
  bags.count = bi; scene.add(bags);

  // ---------- quarantine sign ----------
  {
    const signTex = T.toTexture(T.signTexture(["QUARANTINE", "SECTOR 06 — NO ENTRY", "MILITARY CORDON // SHOOT ON SIGHT"]), { srgb: true, aniso });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshStandardMaterial({ map: signTex, roughness: .7, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: .08 }));
    sign.position.set(-14, 2.1, -19.2); sign.castShadow = true; scene.add(sign);
    for (const s of [-1.4, 1.4]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.9), poleMat); p.position.set(-14 + s, 1.45, -19.25); scene.add(p); }
    circles.push({ x: -14, z: -19.2, r: 1.6 });
  }

  // ---------- dumpster ----------
  {
    const g = new THREE.Group(), mat = metal(0x2f4a33, .7, .4);
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 1.3), mat); b.position.y = .75; b.castShadow = b.receiveShadow = true; g.add(b);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(2.25, .06, 1.35), metal(0x1d2a1f, .6, .5)); lid.position.set(0, 1.55, -.5); lid.rotation.x = -.9; g.add(lid);
    for (const s of [-.9, .9]) for (const t of [-.5, .5]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .08, 8), rubber); w.rotation.x = Math.PI / 2; w.position.set(s, .1, t); g.add(w); }
    g.position.set(-26, 0, 16.2); g.rotation.y = .15; scene.add(g); circles.push({ x: -26.5, z: 16.2, r: 1 }, { x: -25.5, z: 16.2, r: 1 });
  }

  // ---------- debris (instanced) ----------
  {
    const rubble = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), concreteMat([.3, .3]), 160);
    rubble.castShadow = rubble.receiveShadow = true;
    for (let i = 0; i < 160; i++) {
      const nearWall = rand() < .5;
      let x = (rand() - .5) * 60, z = (rand() - .5) * 40;
      if (nearWall) { if (rand() < .5) z = Math.sign(z || 1) * (19 + rand() * 3); else x = Math.sign(x || 1) * (29 + rand() * 3); }
      const s = .06 + rand() * (rand() < .1 ? .3 : .12);
      dummy.position.set(x, s * .5, z); dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3); dummy.scale.set(s, s * .7, s * 1.2);
      dummy.updateMatrix(); rubble.setMatrixAt(i, dummy.matrix);
    }
    scene.add(rubble);
    const paperMat = new THREE.MeshStandardMaterial({ color: 0xb8b2a2, roughness: .9, side: THREE.DoubleSide });
    const papers = new THREE.InstancedMesh(new THREE.PlaneGeometry(.3, .22), paperMat, 90); papers.receiveShadow = true;
    for (let i = 0; i < 90; i++) {
      dummy.position.set((rand() - .5) * 64, .03, (rand() - .5) * 44); dummy.rotation.set(-Math.PI / 2 + (rand() - .5) * .2, 0, rand() * 6); dummy.scale.setScalar(.6 + rand());
      dummy.updateMatrix(); papers.setMatrixAt(i, dummy.matrix);
      papers.setColorAt(i, new THREE.Color().setHSL(.1, .1, .35 + rand() * .4));
    }
    scene.add(papers);
    const bagMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: .25, metalness: .1 }), 26);
    bagMesh.castShadow = true; let bagN = 0;
    for (let i = 0; i < 26; i++) {
      const side = i % 4, t = (rand() - .5);
      const x = side < 2 ? t * 56 : (side === 2 ? -1 : 1) * (28.5 + rand()), z = side < 2 ? (side === 0 ? -1 : 1) * (18.8 + rand()) : t * 36;
      if (Math.abs(x) < 8 || Math.abs(z) < 8) continue;
      dummy.position.set(x, .3, z); dummy.rotation.set(rand(), rand() * 6, rand()); dummy.scale.set(.42 + rand() * .2, .32 + rand() * .15, .38);
      dummy.updateMatrix(); bagMesh.setMatrixAt(bagN++, dummy.matrix);
    }
    bagMesh.count = bagN; scene.add(bagMesh);
    const tireMesh = new THREE.InstancedMesh(new THREE.TorusGeometry(.34, .13, 8, 16), rubber, 6); tireMesh.castShadow = true;
    [[-12, -17], [25.5, -16], [-28, 1], [5, 18.6], [27, 17], [-19, 18]].forEach(([x, z], i) => {
      dummy.position.set(x, .13, z); dummy.rotation.set(Math.PI / 2, 0, rand() * 3); dummy.scale.setScalar(1); dummy.updateMatrix(); tireMesh.setMatrixAt(i, dummy.matrix);
    });
    scene.add(tireMesh);
  }

  // ---------- burning barrels ----------
  const fires = [];
  const barrelMat = metal(0x5a3a22, .8, .5);
  for (const [x, z] of [[-19, 12.5], [23, -15], [-25, -17]]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.32, .3, .9, 16, 1, true), barrelMat); b.position.set(x, .45, z); b.castShadow = true; scene.add(b);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.32, .025, 6, 18), barrelMat); ring.rotation.x = Math.PI / 2; ring.position.set(x, .3, z); scene.add(ring);
    const ring2 = ring.clone(); ring2.position.y = .65; scene.add(ring2);
    const embers = new THREE.Mesh(new THREE.CircleGeometry(.28, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 1.6, .3) })); embers.rotation.x = -Math.PI / 2; embers.position.set(x, .82, z); scene.add(embers);
    let light = null;
    if (!Q.low || fires.length < 2) { light = new THREE.PointLight(0xff7a2e, 40, 16, 1.7); light.position.set(x, 1.6, z); light.castShadow = false; if (light.castShadow) { light.shadow.mapSize.set(512, 512); light.shadow.bias = -.002; } scene.add(light); }
    fires.push({ x, y: .9, z, light, seed: rand() * 100 });
    circles.push({ x, z, r: .45 });
  }
  updaters.push((t) => {
    for (const f of fires) if (f.light) f.light.intensity = 34 + Math.sin(t * 13 + f.seed) * 6 + Math.sin(t * 29 + f.seed * 2) * 5 + (Math.random() - .5) * 8;
  });

  // ---------- ground fog sheets ----------
  const fogTex = T.toTexture(T.fogTexture(256, rand), {});
  const fogSheets = [];
  for (let i = 0; i < (Q.low ? 3 : 6); i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(70, 50), new THREE.MeshBasicMaterial({ map: fogTex.clone(), color: 0x8090a8, transparent: true, opacity: .07, depthWrite: false, fog: true }));
    m.material.map.repeat.set(1.5, 1.2); m.rotation.x = -Math.PI / 2; m.position.y = .35 + i * .45; scene.add(m);
    fogSheets.push({ m, sx: (rand() - .5) * .012, sz: (rand() - .5) * .01 });
  }
  updaters.push((t, dt) => { for (const f of fogSheets) { f.m.material.map.offset.x += f.sx * dt; f.m.material.map.offset.y += f.sz * dt; } });

  // ---------- rain ----------
  const rainCount = Q.low ? 1200 : 4200;
  const rainGeo = new THREE.BufferGeometry(), rp = new Float32Array(rainCount * 6), rt = new Float32Array(rainCount * 2);
  for (let i = 0; i < rainCount; i++) {
    const x = (rand() - .5) * 60, y = rand() * 18, z = (rand() - .5) * 46;
    rp.set([x, y, z, x, y, z], i * 6); rt[i * 2] = 0; rt[i * 2 + 1] = 1;
  }
  rainGeo.setAttribute("position", new THREE.BufferAttribute(rp, 3)); rainGeo.setAttribute("tip", new THREE.BufferAttribute(rt, 1));
  const rainMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uCenter: { value: new THREE.Vector3() } },
    vertexShader: `attribute float tip; uniform float uTime; uniform vec3 uCenter; varying float vA;
      void main(){ vec3 p=position; p.y=mod(p.y-uTime*17.0,18.0); p.x=uCenter.x+mod(p.x-uCenter.x+30.0,60.0)-30.0-p.y*0.12; p.z=uCenter.z+mod(p.z-uCenter.z+23.0,46.0)-23.0;
      p.y+=tip*0.55; p.x+=tip*0.07; vA=tip*0.8+0.2; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,
    fragmentShader: `varying float vA; void main(){ gl_FragColor=vec4(0.62,0.7,0.82,0.16*vA);}`,
    transparent: true, depthWrite: false
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat); rain.frustumCulled = false; scene.add(rain);

  return {
    circles, boxes, fires, rainMat,
    update(t, dt, center) {
      rainMat.uniforms.uTime.value = t; if (center) rainMat.uniforms.uCenter.value.copy(center);
      for (const u of updaters) u(t, dt);
    }
  };
}
