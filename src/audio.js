// Procedural sound design: every effect is synthesised with the Web Audio API.
// No audio files, no downloads, no licences.
export function createAudio() {
  let ctx = null, master = null, dry = null, reverbSend = null, noiseBuf = null, enabled = true, ambience = null, volume = 1;

  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .2;
    master = ctx.createGain(); master.gain.value = enabled ? .8 * volume : 0;
    master.connect(comp); comp.connect(ctx.destination);
    dry = ctx.createGain(); dry.connect(master);
    // generated impulse response: a wet concrete street echo
    const len = ctx.sampleRate * 2.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) { const t = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.2) * (i < 900 ? .2 : 1); }
    }
    const conv = ctx.createConvolver(); conv.buffer = ir;
    reverbSend = ctx.createGain(); reverbSend.gain.value = .32; reverbSend.connect(conv); conv.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    startAmbience();
    return true;
  }
  const ok = () => ctx && enabled && ctx.state === "running";

  function out(node, pan = 0, wet = .5) {
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); node.connect(p); p.connect(dry); if (wet) { const s = ctx.createGain(); s.gain.value = wet; p.connect(s); s.connect(reverbSend); } }
    else { node.connect(dry); if (wet) node.connect(reverbSend); }
  }
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, peak), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }

  function noise({ dur, vol, type = "lowpass", freq = 1000, q = .7, endFreq, delay = 0, pan = 0, wet = .4 }) {
    const t = ctx.currentTime + delay, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noiseBuf; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t);
    if (endFreq) f.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    env(g, t, .004, vol, dur); src.connect(f); f.connect(g); out(g, pan, wet);
    src.start(t, Math.random() * 1.5); src.stop(t + dur + .05);
  }
  function tone({ freq, end, dur, vol, type = "sine", delay = 0, pan = 0, wet = .3, attack = .005 }) {
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (end) o.frequency.exponentialRampToValueAtTime(end, t + dur);
    env(g, t, attack, vol, dur); o.connect(g); out(g, pan, wet); o.start(t); o.stop(t + dur + attack + .05);
  }
  // Formant-filtered voice for groans, retches and grunts.
  function voice({ pitch, end, dur, vol, formants = [520, 1150], pan = 0, wet = .5, rough = .5, delay = 0 }) {
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), sum = ctx.createGain(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.setValueAtTime(pitch, t); o.frequency.exponentialRampToValueAtTime(end || pitch * .7, t + dur);
    lfo.frequency.value = 5 + Math.random() * 6; lg.gain.value = pitch * .06 * (1 + rough); lfo.connect(lg); lg.connect(o.frequency);
    for (const fr of formants) { const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = fr; bp.Q.value = 6; o.connect(bp); bp.connect(sum); }
    sum.gain.value = 2.2; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .25); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    sum.connect(g); out(g, pan, wet);
    o.start(t); lfo.start(t); o.stop(t + dur + .05); lfo.stop(t + dur + .05);
    if (rough > .3) noise({ dur: dur * .8, vol: vol * .35 * rough, type: "bandpass", freq: formants[0] * 1.6, q: 1.2, delay, pan, wet });
  }

  function startAmbience() {
    const mk = (type, freq, q, vol) => {
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = noiseBuf; src.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
      src.connect(f); f.connect(g); g.connect(dry); src.start(); return { f, g };
    };
    ambience = { rain: mk("highpass", 2600, .3, .05), rain2: mk("bandpass", 900, .4, .03), wind: mk("bandpass", 380, .6, .05), drone: null };
    const o = ctx.createOscillator(), og = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = "sawtooth"; o.frequency.value = 41; lp.type = "lowpass"; lp.frequency.value = 120; og.gain.value = .035;
    o.connect(lp); lp.connect(og); og.connect(dry); o.start(); ambience.drone = og;
  }
  let windT = 0, heartT = 0, distantT = 6;
  function update(dt, hpRatio, playing) {
    if (!ok() || !ambience) return;
    windT -= dt;
    if (windT <= 0) { windT = 1.5 + Math.random() * 2.5; const now = ctx.currentTime; ambience.wind.f.frequency.setTargetAtTime(250 + Math.random() * 450, now, 1.2); ambience.wind.g.gain.setTargetAtTime(.025 + Math.random() * .06, now, 1.5); }
    if (playing && hpRatio < .35) { heartT -= dt; if (heartT <= 0) { heartT = .55 + hpRatio * 1.2; tone({ freq: 62, end: 40, dur: .14, vol: .5, wet: 0 }); tone({ freq: 55, end: 38, dur: .12, vol: .35, delay: .17, wet: 0 }); } }
    distantT -= dt;
    if (distantT <= 0) { distantT = 7 + Math.random() * 12; voice({ pitch: 90 + Math.random() * 60, dur: 1.8, vol: .05, pan: Math.random() * 2 - 1, wet: 1, rough: .9 }); }
  }

  function sfx(kind, o = {}) {
    if (!ok()) return;
    const pan = o.pan || 0, v = o.vol == null ? 1 : o.vol;
    switch (kind) {
      case "rifle":
        noise({ dur: .05, vol: .9, type: "highpass", freq: 2500 }); noise({ dur: .22, vol: .8, freq: 2200, endFreq: 300, wet: .9 });
        tone({ freq: 140, end: 45, dur: .16, vol: .8, wet: .3 }); break;
      case "smg":
        noise({ dur: .03, vol: .6, type: "highpass", freq: 3000 }); noise({ dur: .12, vol: .55, freq: 1800, endFreq: 400, wet: .7 });
        tone({ freq: 160, end: 60, dur: .09, vol: .45 }); break;
      case "shotgun":
        noise({ dur: .07, vol: 1, type: "highpass", freq: 1800 }); noise({ dur: .45, vol: 1, freq: 1400, endFreq: 160, wet: 1.1 });
        tone({ freq: 90, end: 32, dur: .35, vol: 1, wet: .4 });
        noise({ dur: .05, vol: .25, type: "bandpass", freq: 2400, q: 3, delay: .32, wet: .1 }); noise({ dur: .06, vol: .25, type: "bandpass", freq: 1900, q: 3, delay: .42, wet: .1 }); break;
      case "flesh":
        noise({ dur: .09, vol: .45 * v, freq: 700, endFreq: 200, pan, wet: .1 }); tone({ freq: 220, end: 70, dur: .08, vol: .2 * v, type: "triangle", pan, wet: 0 }); break;
      case "spark":
        noise({ dur: .05, vol: .35 * v, type: "highpass", freq: 4000, pan, wet: .3 }); tone({ freq: 2400, end: 1800, dur: .06, vol: .08 * v, type: "triangle", pan }); break;
      case "groan":
        voice({ pitch: o.pitch || 110, end: (o.pitch || 110) * (.55 + Math.random() * .3), dur: o.dur || 1.2, vol: .22 * v, pan, wet: .6, rough: .6, formants: [420 + Math.random() * 200, 1000 + Math.random() * 300] }); break;
      case "snarl":
        voice({ pitch: 170, end: 120, dur: .45, vol: .3 * v, pan, wet: .3, rough: 1, formants: [700, 1500] }); break;
      case "retch":
        voice({ pitch: 150, end: 80, dur: .5, vol: .3 * v, pan, rough: 1, formants: [600, 1300] }); noise({ dur: .4, vol: .2 * v, type: "bandpass", freq: 1200, q: 2, endFreq: 500, pan, delay: .25 }); break;
      case "sizzle":
        noise({ dur: .6, vol: .25 * v, type: "highpass", freq: 3500, pan, wet: .3 }); break;
      case "kill":
        tone({ freq: 95, end: 38, dur: .22, vol: .5 * v, pan, wet: .2 }); noise({ dur: .25, vol: .3 * v, freq: 400, endFreq: 120, pan, delay: .12 });
        voice({ pitch: 120, end: 60, dur: .5, vol: .14 * v, pan, rough: .8 }); break;
      case "hurt":
        voice({ pitch: 150 + Math.random() * 30, end: 105, dur: .28, vol: .35, formants: [650, 1150], rough: .4, wet: .1 }); noise({ dur: .08, vol: .35, freq: 600 }); break;
      case "pickup":
        noise({ dur: .03, vol: .45, type: "bandpass", freq: 2600, q: 4 }); noise({ dur: .04, vol: .5, type: "bandpass", freq: 1700, q: 4, delay: .12 });
        noise({ dur: .05, vol: .45, type: "bandpass", freq: 3200, q: 5, delay: .2 }); tone({ freq: 660, end: 880, dur: .12, vol: .08, delay: .26 }); break;
      case "beacon":
        tone({ freq: 1250, dur: .08, vol: .12 * v, pan, wet: .5 }); tone({ freq: 1250, dur: .08, vol: .1 * v, pan, delay: .14, wet: .5 }); break;
      case "empty":
        noise({ dur: .03, vol: .3, type: "bandpass", freq: 3000, q: 6 }); tone({ freq: 300, end: 200, dur: .25, vol: .08, type: "triangle", delay: .05 }); break;
      case "wave":
        for (const [f, d] of [[110, 0], [110.8, 0], [164.8, .02]]) tone({ freq: f, dur: 1.6, vol: .14, type: "sawtooth", delay: d, attack: .5, wet: 1 });
        tone({ freq: 620, end: 900, dur: .9, vol: .05, delay: .2, wet: 1 }); tone({ freq: 900, end: 620, dur: .9, vol: .05, delay: 1.1, wet: 1 }); break;
      case "victory":
        [196, 247, 294, 392].forEach((f, i) => tone({ freq: f, dur: 2.6, vol: .12, type: "triangle", delay: i * .18, attack: .3, wet: 1 })); break;
      case "gameover":
        tone({ freq: 110, end: 40, dur: 2.6, vol: .3, type: "sawtooth", attack: .05, wet: 1 }); tone({ freq: 116, end: 42, dur: 2.6, vol: .2, type: "sawtooth", wet: 1 });
        voice({ pitch: 140, end: 70, dur: 1.5, vol: .3, rough: .9, delay: .2 }); break;
      case "explosion":
        noise({ dur: 1.6, vol: 1.2 * v, freq: 1800, endFreq: 60, pan, wet: 1.2 }); noise({ dur: .12, vol: .9 * v, type: "highpass", freq: 1500, pan });
        tone({ freq: 70, end: 24, dur: 1.1, vol: 1.1 * v, pan, wet: .6 }); tone({ freq: 120, end: 40, dur: .4, vol: .6 * v, type: "triangle", pan });
        noise({ dur: 1.2, vol: .18 * v, type: "bandpass", freq: 3000, q: 2, delay: .15, pan, wet: .4 }); break;
      case "thunder":
        noise({ dur: 3.4, vol: .55 * v, freq: 260, endFreq: 45, wet: 1.2, pan }); noise({ dur: .35, vol: .35 * v, type: "bandpass", freq: 900, q: .8, pan, wet: 1 });
        tone({ freq: 48, end: 28, dur: 2.5, vol: .35 * v, wet: .8 }); break;
      case "roll": noise({ dur: .32, vol: .3, type: "bandpass", freq: 900, q: 1.5, endFreq: 300, wet: .1 }); noise({ dur: .08, vol: .3, freq: 300, delay: .3, wet: 0 }); break;
      case "shove": noise({ dur: .18, vol: .35, type: "bandpass", freq: 1300, q: 2, endFreq: 500, wet: .1 }); tone({ freq: 130, end: 60, dur: .12, vol: .45, delay: .08, wet: .1 }); break;
      case "headshot": noise({ dur: .12, vol: .6 * v, type: "bandpass", freq: 1500, q: 2, pan, wet: .2 }); tone({ freq: 300, end: 90, dur: .14, vol: .3 * v, type: "square", pan, wet: 0 }); noise({ dur: .3, vol: .3 * v, freq: 500, delay: .05, pan }); break;
      case "heal": [523, 659, 784].forEach((f, i) => tone({ freq: f, dur: .25, vol: .09, type: "triangle", delay: i * .07, wet: .6 })); break;
      case "pin": noise({ dur: .03, vol: .4, type: "bandpass", freq: 4200, q: 8 }); tone({ freq: 2200, end: 1800, dur: .08, vol: .06, type: "triangle", delay: .06 }); break;
      case "bounce": tone({ freq: 900 + Math.random() * 300, end: 500, dur: .06, vol: .12 * v, type: "triangle", pan, wet: .2 }); break;
      case "roar":
        voice({ pitch: o.pitch || 75, end: (o.pitch || 75) * .6, dur: o.dur || 1.3, vol: .5 * v, pan, rough: 1, formants: [380, 820], wet: .8 }); tone({ freq: 45, end: 32, dur: 1.2, vol: .35 * v, pan, wet: .5 }); break;
      case "slam": tone({ freq: 60, end: 22, dur: .8, vol: 1 * v, pan, wet: .8 }); noise({ dur: .6, vol: .7 * v, freq: 700, endFreq: 80, pan, wet: 1 }); break;
      case "stomp": tone({ freq: 55, end: 30, dur: .2, vol: .35 * v, pan, wet: .2 }); break;
      case "combo": tone({ freq: 500 + (o.level || 1) * 140, dur: .09, vol: .08, type: "square", wet: .3 }); break;
      case "step": noise({ dur: .05, vol: .07, freq: 500, wet: 0, pan }); break;
      case "click": tone({ freq: 900, end: 600, dur: .04, vol: .08, wet: 0 }); break;
      case "toast": tone({ freq: 780, dur: .06, vol: .05, wet: .2 }); break;
    }
  }

  return {
    init, sfx, update,
    get enabled() { return enabled; },
    setVolume(v) { volume = v; if (ctx && master) master.gain.setTargetAtTime(enabled ? .8 * volume : 0, ctx.currentTime, .03); },
    setEnabled(on) { enabled = on; if (ctx && master) { if (on && ctx.state === "suspended") ctx.resume(); master.gain.setTargetAtTime(on ? .8 * volume : 0, ctx.currentTime, .03); } },
    available: () => !!(window.AudioContext || window.webkitAudioContext)
  };
}
