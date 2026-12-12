// GPU-friendly particle layers and pooled ground decals.
import * as THREE from "three";

function clampTexture(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// One draw call per layer. Particles are plain objects (see game.js pools);
// each frame the live ones are packed into the vertex buffers.
export class ParticleLayer {
  constructor(scene, max, additive, canvas, fogColor, fogDensity) {
    this.max = max; this.additive = additive;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.alpha = new Float32Array(max); this.size = new Float32Array(max); this.rot = new Float32Array(max);
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("pcolor", new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("alpha", new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("size", new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("rot", new THREE.BufferAttribute(this.rot, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: clampTexture(canvas) }, uScale: { value: 600 }, fogColor: { value: fogColor }, fogDensity: { value: fogDensity }, uAdd: { value: additive ? 1 : 0 } },
      vertexShader: `attribute vec3 pcolor; attribute float alpha; attribute float size; attribute float rot;
        uniform float uScale; varying vec3 vColor; varying float vAlpha; varying float vDepth; varying float vRot;
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv;
          gl_PointSize=size*uScale/max(0.1,-mv.z); vColor=pcolor; vAlpha=alpha; vDepth=-mv.z; vRot=rot; }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 fogColor; uniform float fogDensity; uniform float uAdd;
        varying vec3 vColor; varying float vAlpha; varying float vDepth; varying float vRot;
        void main(){ vec2 uv=gl_PointCoord-0.5; float c=cos(vRot), s=sin(vRot); uv=mat2(c,-s,s,c)*uv+0.5;
          vec4 t=texture2D(map,uv); float a=t.a*vAlpha; if(a<0.004) discard;
          float f=1.0-exp(-fogDensity*fogDensity*vDepth*vDepth);
          vec3 col=vColor*t.rgb;
          if(uAdd>0.5) gl_FragColor=vec4(col*(1.0-f),a); else gl_FragColor=vec4(mix(col,fogColor,f),a); }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = additive ? 3 : 2;
    scene.add(this.points);
  }
  write(list, layerId) {
    let n = 0;
    for (let i = 0; i < list.length && n < this.max; i++) {
      const p = list[i]; if (p.layer !== layerId) continue;
      const k = 1 - p.life / p.maxLife, fade = p.fadeIn ? Math.min(1, k * 6) * (1 - k) : (1 - k);
      this.pos[n * 3] = p.x; this.pos[n * 3 + 1] = p.y; this.pos[n * 3 + 2] = p.z;
      this.col[n * 3] = p.r; this.col[n * 3 + 1] = p.g; this.col[n * 3 + 2] = p.b;
      this.alpha[n] = p.a * fade; this.size[n] = p.size + (p.grow || 0) * k; this.rot[n] = p.rot;
      n++;
    }
    const a = this.geo.attributes;
    a.position.needsUpdate = a.pcolor.needsUpdate = a.alpha.needsUpdate = a.size.needsUpdate = a.rot.needsUpdate = true;
    this.geo.setDrawRange(0, n);
  }
  setScale(s) { this.mat.uniforms.uScale.value = s; }
}

// Flat, wet-looking splats that stay on the street (oldest are recycled).
export class DecalPool {
  constructor(scene, canvases, max) {
    this.items = []; this.next = 0;
    this.mats = canvases.map(c => new THREE.MeshStandardMaterial({
      map: clampTexture(c), transparent: true, depthWrite: false, roughness: .35, metalness: 0,
      polygonOffset: true, polygonOffsetFactor: -4, envMapIntensity: .4
    }));
    const geo = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < max; i++) {
      const m = new THREE.Mesh(geo, this.mats[0]); m.rotation.x = -Math.PI / 2; m.visible = false; m.receiveShadow = true;
      m.renderOrder = 1; scene.add(m); this.items.push({ m, t: 0, size: 1 });
    }
  }
  add(x, z, size, matIndex) {
    const d = this.items[this.next]; this.next = (this.next + 1) % this.items.length;
    d.m.material = this.mats[matIndex % this.mats.length];
    d.m.position.set(x, 0.035 + this.next * 0.00004, z); d.m.rotation.z = Math.random() * Math.PI * 2;
    d.size = size; d.t = 0; d.m.scale.setScalar(size * .3); d.m.visible = true;
  }
  update(dt) {
    for (const d of this.items) if (d.m.visible && d.t < .3) { d.t += dt; d.m.scale.setScalar(d.size * Math.min(1, .3 + d.t * 2.6)); }
  }
  clear() { for (const d of this.items) d.m.visible = false; }
}
