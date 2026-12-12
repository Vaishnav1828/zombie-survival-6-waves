// Procedural texture factory.
// Every surface in AFTERDARK is painted here at load time with <canvas>,
// so the game ships with zero image files and zero licensing cost.
import * as THREE from "three";

export function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c;
}

const smooth = t => t * t * (3 - 2 * t);
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const sstep = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// Tileable fractal value noise in [0,1].
export function noiseField(w, h, cells, octaves, rand, persistence = 0.5) {
  const out = new Float32Array(w * h);
  let amp = 1, total = 0;
  for (let o = 0; o < octaves; o++) {
    const c = cells << o, g = new Float32Array(c * c);
    for (let i = 0; i < g.length; i++) g[i] = rand();
    for (let y = 0; y < h; y++) {
      const fy = y / h * c, y0 = fy | 0, ty = smooth(fy - y0), y1 = (y0 + 1) % c;
      for (let x = 0; x < w; x++) {
        const fx = x / w * c, x0 = fx | 0, tx = smooth(fx - x0), x1 = (x0 + 1) % c;
        const a = g[y0 * c + x0], b = g[y0 * c + x1], d = g[y1 * c + x0], e = g[y1 * c + x1];
        out[y * w + x] += ((a + (b - a) * tx) + ((d + (e - d) * tx) - (a + (b - a) * tx)) * ty) * amp;
      }
    }
    total += amp; amp *= persistence;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

// Height field -> tangent-space normal map (OpenGL convention, tileable).
export function normalFromHeight(hgt, w, h, strength) {
  const c = makeCanvas(w, h), ctx = c.getContext("2d"), img = ctx.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const l = hgt[y * w + (x - 1 + w) % w], r = hgt[y * w + (x + 1) % w];
    const u = hgt[((y - 1 + h) % h) * w + x], dn = hgt[((y + 1) % h) * w + x];
    let nx = (l - r) * strength, ny = (dn - u) * strength, nz = 1;
    const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
    const i = (y * w + x) * 4;
    d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function toTexture(canvas, { srgb = false, repeat = [1, 1], aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

// Writes rgb [0..1] arrays + a grey roughness field into canvases.
function packRGB(w, h, r, g, b) {
  const c = makeCanvas(w, h), ctx = c.getContext("2d"), img = ctx.createImageData(w, h), d = img.data;
  for (let i = 0; i < w * h; i++) {
    d[i * 4] = clamp01(r[i]) * 255; d[i * 4 + 1] = clamp01(g[i]) * 255; d[i * 4 + 2] = clamp01(b[i]) * 255; d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}
function packGrey(w, h, v) { return packRGB(w, h, v, v, v); }

// Random-walk crack painter shared by asphalt and concrete.
function paintCracks(w, h, rand, count, cb) {
  for (let k = 0; k < count; k++) {
    let x = rand() * w, y = rand() * h, a = rand() * Math.PI * 2;
    const steps = 40 + rand() * 160;
    for (let s = 0; s < steps; s++) {
      a += (rand() - 0.5) * 0.9; x += Math.cos(a) * 1.6; y += Math.sin(a) * 1.6;
      const xi = ((x | 0) % w + w) % w, yi = ((y | 0) % h + h) % h;
      cb(yi * w + xi, 1); cb(yi * w + (xi + 1) % w, 0.45);
      if (rand() < 0.03) { // branch
        let bx = x, by = y, ba = a + (rand() < 0.5 ? 1 : -1) * 0.9;
        for (let j = 0; j < 25; j++) { ba += (rand() - 0.5) * 0.8; bx += Math.cos(ba) * 1.5; by += Math.sin(ba) * 1.5; cb(((by | 0) % h + h) % h * w + ((bx | 0) % w + w) % w, 0.7); }
      }
    }
  }
}

export function asphaltTextures(S, rand) {
  const n = S * S, fine = noiseField(S, S, 16, 5, rand), broad = noiseField(S, S, 4, 4, rand), wetN = noiseField(S, S, 3, 5, rand, 0.55);
  const r = new Float32Array(n), g = new Float32Array(n), b = new Float32Array(n), ro = new Float32Array(n), hgt = new Float32Array(n);
  const crack = new Float32Array(n), patch = new Float32Array(n);
  paintCracks(S, S, rand, Math.round(S / 70), (i, v) => { crack[i] = Math.max(crack[i], v); });
  for (let k = 0; k < 4; k++) { // repair patches
    const px = rand() * S | 0, py = rand() * S | 0, pw = 60 + rand() * S * 0.25 | 0, ph = 40 + rand() * S * 0.18 | 0;
    for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) patch[((py + y) % S) * S + (px + x) % S] = 1;
  }
  for (let i = 0; i < n; i++) {
    const sp = rand();
    const speck = sp < 0.07 ? 0.07 + rand() * 0.06 : sp > 0.965 ? -0.05 : 0;
    const wet = sstep(0.56, 0.66, wetN[i]);
    let c = 0.15 + fine[i] * 0.07 + (broad[i] - 0.5) * 0.06 + speck - patch[i] * 0.035;
    c *= 1 - crack[i] * 0.55;
    c *= 1 - wet * 0.28;
    r[i] = c * 0.98; g[i] = c; b[i] = c * 1.05;
    ro[i] = 0.9 - wet * 0.8 + fine[i] * 0.06 - patch[i] * 0.05;
    hgt[i] = fine[i] * 0.5 + speck * 0.8 - crack[i] * 1.1 - wet * 0.15;
  }
  return {
    map: packRGB(S, S, r, g, b),
    roughnessMap: packGrey(S, S, ro),
    normalMap: normalFromHeight(hgt, S, S, 1.3)
  };
}

export function concreteTextures(S, rand, tiles = 4) {
  const n = S * S, fine = noiseField(S, S, 16, 4, rand), broad = noiseField(S, S, 3, 4, rand), stain = noiseField(S, S, 5, 4, rand);
  const r = new Float32Array(n), g = new Float32Array(n), b = new Float32Array(n), ro = new Float32Array(n), hgt = new Float32Array(n);
  const crack = new Float32Array(n), tile = S / tiles, tileTone = [];
  for (let i = 0; i < tiles * tiles; i++) tileTone.push((rand() - 0.5) * 0.05);
  paintCracks(S, S, rand, Math.round(S / 90), (i, v) => { crack[i] = Math.max(crack[i], v); });
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, tx = x % tile, ty = y % tile;
    const seam = Math.min(tx, ty, tile - tx, tile - ty) < 2.2 ? 1 : 0;
    const tone = tileTone[((y / tile) | 0) * tiles + ((x / tile) | 0)];
    const st = sstep(0.55, 0.75, stain[i]);
    let c = 0.36 + fine[i] * 0.08 + (broad[i] - 0.5) * 0.08 + tone - seam * 0.14 - st * 0.12 - crack[i] * 0.12;
    if (rand() < 0.02) c -= 0.04;
    r[i] = c * 1.0; g[i] = c * 0.99; b[i] = c * 0.96;
    ro[i] = 0.88 - st * 0.35;
    hgt[i] = fine[i] * 0.4 - seam * 1.2 - crack[i] * 0.8;
  }
  return { map: packRGB(S, S, r, g, b), roughnessMap: packGrey(S, S, ro), normalMap: normalFromHeight(hgt, S, S, 1.6) };
}

// Facade: one tile = 2 floors x 3 window bays (12 m wide x 7 m tall).
export function facadeTextures(S, rand, style) {
  const col = makeCanvas(S, S), emi = makeCanvas(S, S), rough = makeCanvas(S, S);
  const c = col.getContext("2d"), e = emi.getContext("2d"), q = rough.getContext("2d");
  const n = noiseField(S, S, 8, 5, rand), hgt = new Float32Array(S * S);
  const [wr, wg, wb] = style.wall;
  const img = c.createImageData(S, S), d = img.data;
  const brickH = S / 56, brickW = brickH * 2.6;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x;
    let k = 0.82 + n[i] * 0.3, h = n[i] * 0.4;
    if (style.brick) {
      const row = (y / brickH) | 0, off = row % 2 ? brickW / 2 : 0;
      const bx = ((x + off) / brickW) | 0, mortar = (y % brickH < 1.4) || ((x + off) % brickW < 1.4);
      const bt = (Math.sin(bx * 12.9898 + row * 78.233) * 43758.5453) % 1;
      if (mortar) { k = 1.25 + n[i] * 0.2; h = -0.6; } else k *= 0.88 + Math.abs(bt) * 0.24;
    }
    // vertical rain streaks
    const streak = Math.sin(x * 0.21 + n[(x % S)] * 9) * 0.5 + 0.5;
    k *= 1 - streak * 0.08 * (y / S);
    d[i * 4] = Math.min(255, wr * k); d[i * 4 + 1] = Math.min(255, wg * k); d[i * 4 + 2] = Math.min(255, wb * k); d[i * 4 + 3] = 255;
    hgt[i] = h;
  }
  c.putImageData(img, 0, 0);
  e.fillStyle = "#000"; e.fillRect(0, 0, S, S);
  q.fillStyle = "rgb(225,225,225)"; q.fillRect(0, 0, S, S);
  const bayW = S / 3, floorH = S / 2;
  for (let f = 0; f < 2; f++) for (let bay = 0; bay < 3; bay++) {
    const ww = bayW * 0.46, wh = floorH * 0.5, x = bay * bayW + (bayW - ww) / 2, y = f * floorH + floorH * 0.22;
    // sill and lintel
    c.fillStyle = style.trim; c.fillRect(x - 6, y + wh, ww + 12, 7); c.fillRect(x - 4, y - 8, ww + 8, 6);
    c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(x - 6, y + wh + 7, ww + 12, 18); // grime under sill
    c.fillStyle = "#1b1d20"; c.fillRect(x - 3, y - 3, ww + 6, wh + 6); // frame
    const roll = rand();
    for (let yy = (y | 0) - 3; yy < y + wh + 3; yy++) for (let xx = (x | 0) - 3; xx < x + ww + 3; xx++) if (xx >= 0 && yy >= 0 && xx < S && yy < S) hgt[yy * S + xx] = -1.3;
    if (roll < 0.12) { // boarded up
      c.fillStyle = "#3a2e22"; c.fillRect(x, y, ww, wh);
      for (let p = 0; p < 5; p++) { c.fillStyle = p % 2 ? "#5a4632" : "#4c3b2a"; c.save(); c.translate(x + ww / 2, y + wh * (p + .5) / 5); c.rotate((rand() - .5) * .25); c.fillRect(-ww * .55, -wh / 12, ww * 1.1, wh / 6.5); c.restore(); }
      q.fillStyle = "rgb(235,235,235)"; q.fillRect(x, y, ww, wh);
    } else if (roll < 0.22) { // broken, dark inside
      c.fillStyle = "#050607"; c.fillRect(x, y, ww, wh);
      c.fillStyle = "#2a3540";
      for (let s = 0; s < 4; s++) { c.beginPath(); const sx = x + rand() * ww; c.moveTo(sx, y); c.lineTo(sx + (rand() - .5) * 30, y + rand() * wh * .5); c.lineTo(sx + 14, y); c.fill(); }
      q.fillStyle = "rgb(240,240,240)"; q.fillRect(x, y, ww, wh);
    } else {
      const lit = roll > 1 - style.lit, tv = lit && rand() < 0.25;
      const gr = c.createLinearGradient(x, y, x + ww, y + wh);
      if (lit) { gr.addColorStop(0, tv ? "#6f8fb8" : "#e8b070"); gr.addColorStop(1, tv ? "#2c4a78" : "#a8642c"); }
      else { gr.addColorStop(0, "#26303a"); gr.addColorStop(0.5, "#11161c"); gr.addColorStop(1, "#1d252d"); }
      c.fillStyle = gr; c.fillRect(x, y, ww, wh);
      if (!lit) { c.fillStyle = "rgba(150,170,190,.08)"; c.beginPath(); c.moveTo(x, y + wh * .7); c.lineTo(x + ww * .6, y); c.lineTo(x + ww * .8, y); c.lineTo(x, y + wh); c.fill(); }
      if (lit) {
        const eg = e.createLinearGradient(x, y, x, y + wh);
        eg.addColorStop(0, tv ? "#5577aa" : "#ffbe78"); eg.addColorStop(1, tv ? "#223a66" : "#b8682c");
        e.fillStyle = eg; e.fillRect(x, y, ww, wh);
        // curtains / silhouettes
        c.fillStyle = "rgba(40,20,10,.55)"; e.fillStyle = "rgba(0,0,0,.6)";
        const cw = ww * (0.15 + rand() * 0.2); c.fillRect(x, y, cw, wh); e.fillRect(x, y, cw, wh);
        c.fillRect(x + ww - cw * .8, y, cw * .8, wh); e.fillRect(x + ww - cw * .8, y, cw * .8, wh);
      }
      // mullions
      c.fillStyle = "#1b1d20"; e.fillStyle = "#000";
      c.fillRect(x + ww / 2 - 2, y, 4, wh); e.fillRect(x + ww / 2 - 2, y, 4, wh);
      c.fillRect(x, y + wh * .45 - 2, ww, 4); e.fillRect(x, y + wh * .45 - 2, ww, 4);
      q.fillStyle = "rgb(28,28,28)"; q.fillRect(x, y, ww, wh);
    }
  }
  // AC units and pipes for silhouette detail
  for (let k = 0; k < 2; k++) {
    if (rand() < .55) { const ax = rand() * (S - 60), ay = rand() * S * .8; c.fillStyle = "#6e6f69"; c.fillRect(ax, ay, 46, 30); c.fillStyle = "#3d3e3a"; for (let l = 0; l < 6; l++) c.fillRect(ax + 4, ay + 4 + l * 4, 38, 2); }
  }
  if (style.pipe) { c.fillStyle = "#2f3134"; c.fillRect(S - 14, 0, 7, S); }
  return {
    map: col, emissiveMap: emi, roughnessMap: rough,
    normalMap: normalFromHeight(hgt, S, S, 1.5)
  };
}

// Organic, mottled skin. Spitters get a sick yellow-green tone with pustules.
export function skinTexture(S, rand, tone, spitter) {
  const n = noiseField(S, S, 6, 5, rand), m = noiseField(S, S, 12, 3, rand);
  const r = new Float32Array(S * S), g = new Float32Array(S * S), b = new Float32Array(S * S);
  const vein = new Float32Array(S * S);
  paintCracks(S, S, rand, 18, (i, v) => { vein[i] = Math.max(vein[i], v * 0.8); });
  for (let i = 0; i < S * S; i++) {
    const blotch = sstep(0.6, 0.78, m[i]);
    const k = 0.78 + n[i] * 0.45;
    r[i] = tone[0] * k * (1 - blotch * 0.35) + blotch * 0.05 - vein[i] * 0.12;
    g[i] = tone[1] * k * (1 - blotch * 0.45) - vein[i] * 0.16;
    b[i] = tone[2] * k * (1 - blotch * 0.2) + blotch * 0.04 - vein[i] * 0.05;
  }
  const canvas = packRGB(S, S, r, g, b), ctx = canvas.getContext("2d");
  // dried blood and wounds
  for (let k = 0; k < 9; k++) {
    const x = rand() * S, y = rand() * S, rr = 3 + rand() * 12;
    const gr = ctx.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, "rgba(60,4,4,.95)"); gr.addColorStop(1, "rgba(70,10,8,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
  }
  if (spitter) for (let k = 0; k < 26; k++) {
    const x = rand() * S, y = rand() * S, rr = 2 + rand() * 6;
    const gr = ctx.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, "rgba(210,255,90,1)"); gr.addColorStop(.6, "rgba(120,160,30,.8)"); gr.addColorStop(1, "rgba(60,70,20,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
  }
  return canvas;
}

// Fabric with weave, grime, blood and tears.
export function clothTexture(S, rand, base, blood = 0.5, pattern = "plain") {
  const n = noiseField(S, S, 8, 4, rand), dirt = noiseField(S, S, 3, 4, rand);
  const r = new Float32Array(S * S), g = new Float32Array(S * S), b = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x;
    let k = 0.82 + n[i] * 0.3 + ((x + y) % 2 ? 0.03 : -0.03);
    if (pattern === "plaid") k *= ((x / 16 | 0) % 2 ? 0.75 : 1) * ((y / 16 | 0) % 2 ? 0.8 : 1);
    if (pattern === "denim") k *= 0.9 + 0.12 * Math.sin((x + y) * 1.6);
    if (pattern === "camo") { const cm = n[(i * 7) % (S * S)]; k *= cm > .6 ? .62 : cm > .45 ? .82 : 1; }
    const d = sstep(0.45, 0.8, dirt[i]) * 0.45;
    r[i] = base[0] * k * (1 - d) + d * 0.12; g[i] = base[1] * k * (1 - d) + d * 0.1; b[i] = base[2] * k * (1 - d) + d * 0.07;
  }
  const canvas = packRGB(S, S, r, g, b), ctx = canvas.getContext("2d");
  const stains = Math.round(blood * 14);
  for (let k = 0; k < stains; k++) {
    const x = rand() * S, y = rand() * S, rr = 6 + rand() * 26;
    const gr = ctx.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, "rgba(58,3,3,.92)"); gr.addColorStop(.7, "rgba(80,8,6,.55)"); gr.addColorStop(1, "rgba(80,8,6,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * (0.6 + rand() * 0.8), rand() * 3, 0, Math.PI * 2); ctx.fill();
    for (let dr = 0; dr < 3; dr++) { ctx.fillStyle = "rgba(60,4,4,.7)"; ctx.fillRect(x + (rand() - .5) * rr, y, 2, rr * (1 + rand() * 2)); }
  }
  for (let k = 0; k < 5; k++) { // tears
    const x = rand() * S, y = rand() * S;
    ctx.fillStyle = "rgba(20,14,12,.85)"; ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) ctx.lineTo(x + (rand() - .5) * 26, y + (rand() - .2) * 22);
    ctx.fill();
  }
  return canvas;
}

// Blood / acid splatter decals (RGBA).
export function splatTexture(S, rand, rgb, alpha = 0.95) {
  const c = makeCanvas(S, S), ctx = c.getContext("2d"), cx = S / 2, cy = S / 2;
  const fill = a => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
  ctx.fillStyle = fill(alpha);
  for (let k = 0; k < 14; k++) {
    const a = rand() * Math.PI * 2, d = rand() * S * 0.12, rr = S * (0.06 + rand() * 0.1);
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rr, 0, Math.PI * 2); ctx.fill();
  }
  for (let k = 0; k < 26; k++) { // droplets and streaks
    const a = rand() * Math.PI * 2, d = S * (0.18 + rand() * 0.28), rr = 1 + rand() * S * 0.025;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rr, 0, Math.PI * 2); ctx.fill();
    if (rand() < .4) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillRect(S * .1, -rr * .5, d - S * .1, rr); ctx.restore(); }
  }
  // darker core
  const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 0.2);
  gr.addColorStop(0, `rgba(${rgb[0] * .5 | 0},${rgb[1] * .5 | 0},${rgb[2] * .5 | 0},${alpha})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalCompositeOperation = "source-atop"; ctx.fillStyle = gr; ctx.fillRect(0, 0, S, S);
  return c;
}

export function radialTexture(S, inner = "rgba(255,255,255,1)", outer = "rgba(255,255,255,0)", stop = 0) {
  const c = makeCanvas(S, S), ctx = c.getContext("2d"), gr = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(stop, inner); gr.addColorStop(1, outer);
  ctx.fillStyle = gr; ctx.fillRect(0, 0, S, S);
  return c;
}

export function smokeTexture(S, rand) {
  const n = noiseField(S, S, 4, 4, rand), c = makeCanvas(S, S), ctx = c.getContext("2d"), img = ctx.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = x / S - .5, dy = y / S - .5, r = Math.sqrt(dx * dx + dy * dy) * 2;
    const a = clamp01((1 - r) * 1.4) * (0.45 + n[y * S + x] * 0.8);
    const i = (y * S + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = clamp01(a) * 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function flashTexture(S) {
  const c = makeCanvas(S, S), ctx = c.getContext("2d");
  ctx.drawImage(radialTexture(S, "rgba(255,255,255,1)", "rgba(255,200,120,0)", 0.05), 0, 0);
  ctx.translate(S / 2, S / 2); ctx.globalCompositeOperation = "lighter";
  for (let k = 0; k < 6; k++) {
    ctx.rotate(Math.PI / 3 + (k % 2) * 0.2);
    const gr = ctx.createLinearGradient(0, 0, S / 2, 0); gr.addColorStop(0, "rgba(255,230,180,.9)"); gr.addColorStop(1, "rgba(255,160,60,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, -S * .03); ctx.lineTo(S / 2, 0); ctx.lineTo(0, S * .03); ctx.fill();
  }
  return c;
}

export function crateTexture(S, rand) {
  const c = makeCanvas(S, S), ctx = c.getContext("2d"), n = noiseField(S, S, 8, 4, rand);
  const img = ctx.createImageData(S, S), d = img.data;
  for (let i = 0; i < S * S; i++) { const k = .75 + n[i] * .4; d[i * 4] = 70 * k; d[i * 4 + 1] = 80 * k; d[i * 4 + 2] = 46 * k; d[i * 4 + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  ctx.strokeStyle = "rgba(20,24,12,.8)"; ctx.lineWidth = S * .035; ctx.strokeRect(S * .03, S * .03, S * .94, S * .94);
  ctx.beginPath(); ctx.moveTo(0, S / 2); ctx.lineTo(S, S / 2); ctx.lineWidth = S * .02; ctx.stroke();
  for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? "#d9b21f" : "#151515"; ctx.beginPath(); const x = k * S / 8; ctx.moveTo(x, S * .82); ctx.lineTo(x + S / 8, S * .82); ctx.lineTo(x + S / 16, S * .93); ctx.lineTo(x - S / 16, S * .93); ctx.fill(); }
  ctx.fillStyle = "rgba(225,220,190,.85)"; ctx.font = `900 ${S * .15}px Impact, Arial Black, sans-serif`; ctx.textAlign = "center";
  ctx.fillText("AMMO", S / 2, S * .36); ctx.font = `700 ${S * .06}px monospace`; ctx.fillText("CAL 5.56 · 12GA · 9MM", S / 2, S * .46);
  ctx.fillText("SUPPLY DROP // Q-06", S / 2, S * .68);
  return c;
}

export function grimeTexture(S, rand) {
  const n = noiseField(S, S, 6, 5, rand), rust = noiseField(S, S, 10, 3, rand);
  const r = new Float32Array(S * S), g = new Float32Array(S * S), b = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) {
    const dirt = sstep(.5, .85, n[i]) * .45, rs = sstep(.78, .86, rust[i]) * .7;
    r[i] = (1 - dirt) * (1 - rs) + rs * .42; g[i] = (1 - dirt) * (1 - rs) + rs * .2; b[i] = (1 - dirt * 1.1) * (1 - rs) + rs * .08;
  }
  return packRGB(S, S, r, g, b);
}

export function paintTexture(W, H, rand, color = "255,255,255") {
  const c = makeCanvas(W, H), ctx = c.getContext("2d"), n = noiseField(W, H, 32, 3, rand), wear = noiseField(W, H, 4, 3, rand), img = ctx.createImageData(W, H), d = img.data;
  const [cr, cg, cb] = color.split(",").map(Number);
  for (let i = 0; i < W * H; i++) { const a = sstep(.18, .42, n[i] * .55 + wear[i] * .45) * (.75 + rand() * .25); d[i * 4] = cr * .82; d[i * 4 + 1] = cg * .82; d[i * 4 + 2] = cb * .82; d[i * 4 + 3] = a * 215; }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function puddleTexture(S, rand) {
  const n = noiseField(S, S, 4, 4, rand), c = makeCanvas(S, S), ctx = c.getContext("2d"), img = ctx.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = x / S - .5, dy = y / S - .5, r = Math.sqrt(dx * dx + dy * dy) * 2;
    const a = sstep(0.05, 0.25, (1 - r) * 0.7 + (n[y * S + x] - .5) * .6);
    const i = (y * S + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = a * 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function fogTexture(S, rand) {
  const n = noiseField(S, S, 3, 5, rand), c = makeCanvas(S, S), ctx = c.getContext("2d"), img = ctx.createImageData(S, S), d = img.data;
  for (let i = 0; i < S * S; i++) { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = sstep(.35, .8, n[i]) * 255; }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function signTexture(lines, w = 512, h = 256) {
  const c = makeCanvas(w, h), ctx = c.getContext("2d");
  ctx.fillStyle = "#c9a516"; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#111"; ctx.fillRect(w * .03, h * .06, w * .94, h * .88);
  ctx.fillStyle = "#d8b61b"; ctx.textAlign = "center";
  ctx.font = `900 ${h * .26}px Impact, Arial Black, sans-serif`; ctx.fillText(lines[0], w / 2, h * .42);
  ctx.font = `700 ${h * .12}px Arial, sans-serif`; ctx.fillText(lines[1], w / 2, h * .66);
  ctx.font = `700 ${h * .09}px monospace`; ctx.fillStyle = "#e0e0e0"; ctx.fillText(lines[2], w / 2, h * .84);
  // weathering
  for (let k = 0; k < 400; k++) { ctx.fillStyle = `rgba(0,0,0,${Math.random() * .25})`; ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 1 + Math.random() * 3); }
  return c;
}

export function beamTexture() {
  const c = makeCanvas(8, 256), ctx = c.getContext("2d"), gr = ctx.createLinearGradient(0, 256, 0, 0);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.25, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 8, 256);
  return c;
}
