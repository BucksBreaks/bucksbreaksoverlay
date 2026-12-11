// Team-themed "TAKEN!" scenes for team-alerts.html.
// Each scene is drawn in code (SVG + CSS), so there is no art to buy or host.
// A team listed here plays its own scene; every other team keeps the logo fly-across.
// Each scene runs about 2.5 s inside the alert's 3.3 s slot; the logo pop/shatter and the
// "TEAM TAKEN!" label from team-alerts.html still play on top.

const CSS = `
.scene-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:4}
.scene-shake{animation:sc-shake .11s linear 0s 18}
@keyframes sc-shake{0%{transform:translate(0,0)}25%{transform:translate(.5vmin,-.35vmin)}50%{transform:translate(-.45vmin,.3vmin)}75%{transform:translate(.35vmin,.45vmin)}100%{transform:translate(0,0)}}
.sc-svg{display:block;width:100%;height:auto;overflow:visible}

/* ---------- Bills: buffalo stampede ---------- */
.bf-run{position:absolute;left:0;width:calc(var(--s) * max(23vw,15vh));transform:translateX(-40vw);animation:bf-run var(--d) linear var(--delay) forwards;filter:drop-shadow(0 0 .7vmin var(--glow)) drop-shadow(0 1.4vmin 1vmin rgba(0,0,0,.45))}
.bf-bob{animation:bf-bob .34s ease-in-out infinite alternate;animation-delay:var(--phase)}
.bf-leg{transform-box:view-box;animation:bf-leg .34s ease-in-out infinite alternate;animation-delay:var(--phase)}
.bf-leg.b{animation-delay:calc(var(--phase) - .34s)}
@keyframes bf-run{from{transform:translateX(-40vw)}to{transform:translateX(135vw)}}
@keyframes bf-bob{from{transform:translateY(0) rotate(1.5deg)}to{transform:translateY(-7%) rotate(-2deg)}}
@keyframes bf-leg{from{transform:rotate(30deg)}to{transform:rotate(-30deg)}}
.dust{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(214,186,140,.85) 0%,rgba(170,140,100,.55) 45%,rgba(150,120,90,0) 72%);animation:dust 1.3s ease-out forwards}
@keyframes dust{0%{transform:scale(.3);opacity:.95}100%{transform:translate(-6vw,-5vh) scale(1.8);opacity:0}}
.bf-streak{position:absolute;height:.7vmin;border-radius:99px;background:linear-gradient(90deg,transparent,var(--c));opacity:.85;animation:bf-streak .55s ease-out forwards}
@keyframes bf-streak{from{transform:translateX(-30vw) scaleX(.4);opacity:0}30%{opacity:.9}to{transform:translateX(120vw) scaleX(1);opacity:0}}

/* ---------- Eagles: eagle swoop ---------- */
.eg-fly{position:absolute;left:0;top:6vh;width:max(46vw,30vh);animation:eg-fly 2.3s cubic-bezier(.35,.05,.45,1) .05s forwards;transform:translate(-55vw,-12vh) rotate(22deg) scale(.55);filter:drop-shadow(0 0 1.2vmin var(--glow)) drop-shadow(0 2vmin 1.4vmin rgba(0,0,0,.45))}
@keyframes eg-fly{
  0%{transform:translate(-55vw,-12vh) rotate(24deg) scale(.55)}
  38%{transform:translate(22vw,26vh) rotate(4deg) scale(1.1)}
  55%{transform:translate(40vw,27vh) rotate(-6deg) scale(1.2)}
  100%{transform:translate(125vw,-34vh) rotate(-24deg) scale(.7)}
}
.eg-wing{transform-box:view-box;transform-origin:132px 86px;animation:eg-flap .42s ease-in-out 0s 3,eg-glide .5s ease-out 1.26s forwards}
.eg-wing.far{animation-delay:.04s,1.3s}
@keyframes eg-flap{0%{transform:scaleY(1)}50%{transform:scaleY(-.5) skewX(-8deg)}100%{transform:scaleY(1)}}
@keyframes eg-glide{from{transform:scaleY(1)}to{transform:scaleY(.82) rotate(-4deg)}}
.eg-wind{position:absolute;height:.45vmin;border-radius:99px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent);animation:eg-wind .7s ease-out forwards}
@keyframes eg-wind{from{transform:translateX(0) scaleX(.3);opacity:0}25%{opacity:.85}to{transform:translateX(38vw) scaleX(1);opacity:0}}
.feather{position:absolute;width:max(3.2vw,2vh);animation:feather 1.6s ease-in forwards}
@keyframes feather{
  0%{transform:translate(0,0) rotate(var(--r0));opacity:0}
  10%{opacity:1}
  35%{transform:translate(calc(var(--dx) * .35),6vh) rotate(calc(var(--r0) + 50deg))}
  65%{transform:translate(calc(var(--dx) * .7),13vh) rotate(calc(var(--r0) - 30deg))}
  100%{transform:translate(var(--dx),22vh) rotate(calc(var(--r0) + 40deg));opacity:0}
}

/* ---------- Dolphins: dolphin splash ---------- */
.water{position:absolute;left:-5vw;right:-5vw;bottom:0;height:24vh;transform:translateY(105%);animation:water-in .45s ease-out forwards,water-out .55s ease-in 2.45s forwards}
@keyframes water-in{to{transform:translateY(0)}}
@keyframes water-out{from{transform:translateY(0)}to{transform:translateY(105%)}}
.wave{position:absolute;left:0;bottom:0;width:200%;height:100%;animation:wave-x 1.6s linear infinite}
.wave.back{animation-duration:2.3s;animation-direction:reverse;opacity:.75;bottom:2vh}
@keyframes wave-x{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.dp-x{position:absolute;left:0;top:72vh;width:max(30vw,20vh);animation:dp-x var(--d) linear var(--delay) both}
.dp-y{animation:dp-y var(--d) linear var(--delay) both}
.dp-r{animation:dp-r var(--d) linear var(--delay) both;filter:drop-shadow(0 0 1vmin var(--glow)) drop-shadow(0 1.5vmin 1.2vmin rgba(0,0,0,.4))}
@keyframes dp-x{from{transform:translateX(var(--x0))}to{transform:translateX(var(--x1))}}
@keyframes dp-y{0%{transform:translateY(12vh);animation-timing-function:cubic-bezier(.2,.6,.4,1)}50%{transform:translateY(var(--apex));animation-timing-function:cubic-bezier(.6,0,.8,.4)}100%{transform:translateY(12vh)}}
@keyframes dp-r{from{transform:rotate(-52deg)}to{transform:rotate(58deg)}}
.drop{position:absolute;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:radial-gradient(circle at 35% 30%,#fff,var(--c) 70%);animation:drop .95s cubic-bezier(.2,.7,.5,1) forwards}
@keyframes drop{
  0%{transform:translate(0,0) scale(.6);opacity:1}
  45%{transform:translate(calc(var(--dx) * .55),calc(var(--dy) * -1)) scale(1)}
  100%{transform:translate(var(--dx),6vh) scale(.7);opacity:0}
}
.foam{position:absolute;border-radius:50%;border:.6vmin solid rgba(255,255,255,.9);transform:translate(-50%,-50%) scale(.2,.08);animation:foam .8s ease-out forwards}
@keyframes foam{to{transform:translate(-50%,-50%) scale(1.6,.45);opacity:0}}
`;

let cssAdded = false;
function addCss() {
  if (cssAdded) return;
  const s = document.createElement('style');
  s.textContent = CSS;
  document.head.appendChild(s);
  cssAdded = true;
}

function el(parent, cls, html = '') {
  const d = document.createElement('div');
  d.className = cls;
  if (html) d.innerHTML = html;
  parent.appendChild(d);
  return d;
}
const later = (ms, fn) => setTimeout(fn, ms);
const rand = (a, b) => a + Math.random() * (b - a);

// ---------- artwork (all facing right) ----------

function buffaloSvg(tone) {
  // tone: 0 = far (darker), 1 = near
  const fur = tone ? '#3b2616' : '#271910';
  const mane = tone ? '#6a4527' : '#47301c';
  const leg = tone ? '#2c1c10' : '#1d130b';
  const farLeg = tone ? '#22160c' : '#160e07';
  const L = (x, cls, color) => `<g class="bf-leg ${cls}" style="transform-origin:${x + 6}px 86px">
      <path d="M${x} 82 L${x + 13} 82 L${x + 11} 122 L${x + 2} 122 Z" fill="${color}"/>
      <rect x="${x}" y="120" width="13" height="7" rx="2.5" fill="#0d0804"/></g>`;
  return `<svg class="sc-svg" viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">
    ${L(62, 'a', farLeg)}${L(146, 'b', farLeg)}
    <path d="M38 62 C28 64 22 76 24 90" stroke="${fur}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="24" cy="93" rx="4.5" ry="8" fill="${fur}"/>
    <path d="M36 66 C33 48 50 40 74 42 C92 22 128 12 150 24 C166 32 172 48 170 62 L168 92 C148 102 104 102 74 98 C52 96 38 88 36 66 Z" fill="${fur}"/>
    <path d="M118 22 C140 12 164 26 170 46 C174 66 172 86 166 100 L158 106 L154 98 L148 104 L144 94 C136 72 126 46 118 22 Z" fill="${mane}"/>
    <path d="M160 50 C172 42 190 46 197 58 C202 68 200 84 192 90 C184 96 170 94 164 86 C157 78 155 60 160 50 Z" fill="${fur}"/>
    <path d="M166 86 C166 100 172 110 180 110 C184 104 184 96 182 90 Z" fill="${mane}"/>
    <path d="M171 52 C167 41 173 31 185 29 C181 36 180 43 181 51 Z" fill="#efe4c8"/>
    <circle cx="186" cy="61" r="2.6" fill="#fff"/><circle cx="186.6" cy="61" r="1.2" fill="#111"/>
    <circle cx="196" cy="79" r="1.5" fill="#0d0804"/>
    ${L(78, 'b', leg)}${L(134, 'a', leg)}
  </svg>`;
}

function eagleSvg(accent) {
  const wing = (fill, edge) => `<path d="M134 88 C116 62 86 32 36 16 L48 29 L24 31 L42 42 L18 48 L40 56 L22 65 L48 70 C80 78 106 88 124 98 Z" fill="${fill}"/>
    <path d="M36 16 L48 29 L24 31 L42 42 L18 48 L40 56 L22 65 L48 70 C60 70 66 64 70 58 C60 46 50 32 36 16 Z" fill="${edge}"/>`;
  return `<svg class="sc-svg" viewBox="0 0 260 170" xmlns="http://www.w3.org/2000/svg">
    <g class="eg-wing far">${wing('#2a1a0d', '#1a1007')}</g>
    <path d="M72 92 L28 78 L34 88 L24 92 L34 97 L28 106 L72 102 Z" fill="#f4f4f2"/>
    <path d="M66 94 C82 78 130 72 162 79 C174 83 178 93 170 101 C150 112 100 112 66 102 Z" fill="#4b2d16"/>
    <path d="M118 104 L113 118 L108 121 M118 104 L117 120 L113 124 M128 104 L126 119 L121 122" stroke="#f2b705" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M156 80 C161 64 184 60 196 70 C203 77 201 88 192 92 C180 98 165 96 156 92 Z" fill="#fbfbf8"/>
    <path d="M193 72 C206 71 215 78 213 88 C211 95 204 93 203 88 C201 85 197 87 191 87 Z" fill="#f5b400"/>
    <path d="M176 71 L193 72" stroke="#3a3a3a" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="186" cy="76" r="2.4" fill="#111"/>
    <g class="eg-wing near">${wing('#5a371c', accent)}</g>
  </svg>`;
}

function featherSvg() {
  return `<svg class="sc-svg" viewBox="0 0 40 14"><path d="M2 7 C10 0 28 0 38 7 C28 14 10 14 2 7 Z" fill="#5a371c"/><path d="M2 7 L38 7" stroke="#e8e2d6" stroke-width="1"/></svg>`;
}

function dolphinSvg(id) {
  // friendly bottlenose: rounded forehead, short beak, curved dorsal fin
  const fin = '#1d8793';
  return `<svg class="sc-svg" viewBox="0 0 240 110" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="dpg${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${fin}"/><stop offset=".5" stop-color="#5fc8d1"/><stop offset=".78" stop-color="#e9f8fa"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
    <path d="M44 60 C30 52 18 40 6 34 C14 46 16 54 18 60 C16 66 14 74 6 86 C18 80 30 68 44 62 Z" fill="${fin}"/>
    <path d="M40 55 C70 45 96 38 114 37 C116 26 112 14 104 6 C124 10 138 22 146 36 C166 36 184 34 196 38 C206 41 211 46 209 53 L228 55 C234 56 234 61 228 62 L207 64 C190 73 150 80 110 76 C80 72 58 67 40 62 Z" fill="url(#dpg${id})"/>
    <path d="M150 70 C150 82 144 92 134 98 C150 94 160 84 162 72 Z" fill="${fin}"/>
    <path d="M207 64 C213 65 221 63 228 61" stroke="#0f5560" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="190" cy="50" r="3.2" fill="#0b2a30"/><circle cx="191" cy="49" r="1" fill="#fff"/>
  </svg>`;
}

function waveSvg(top, bottom) {
  // two identical periods so translateX(-50%) loops seamlessly
  const seg = 'c 50 -26 100 -26 150 0 c 50 26 100 26 150 0';
  return `<svg viewBox="0 0 1200 200" preserveAspectRatio="none" style="width:100%;height:100%;display:block">
    <defs><linearGradient id="wg${top.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <path d="M0 40 ${seg} ${seg} ${seg} ${seg} L1200 200 L0 200 Z" fill="url(#wg${top.slice(1)})"/>
    <path d="M0 40 ${seg} ${seg} ${seg} ${seg}" stroke="rgba(255,255,255,.85)" stroke-width="6" fill="none"/>
  </svg>`;
}

// ---------- scenes ----------

function stampede(fx, m) {
  fx.classList.add('scene-shake');
  const layer = el(fx, 'scene-layer');
  layer.style.setProperty('--glow', m.secondary);
  const herd = [
    // [size, top (vh), delay (s), duration (s), near?]
    [0.62, 50, 0.00, 1.75, 0], [0.70, 54, 0.22, 1.70, 0], [0.66, 48, 0.40, 1.80, 0],
    [0.95, 60, 0.08, 1.55, 1], [1.10, 66, 0.30, 1.50, 1], [0.90, 58, 0.52, 1.55, 1], [1.20, 70, 0.62, 1.45, 1],
  ];
  herd.forEach(([s, top, delay, d, near], i) => {
    const b = el(layer, 'bf-run', `<div class="bf-bob">${buffaloSvg(near)}</div>`);
    b.style.cssText += `--s:${s};--d:${d}s;--delay:${delay}s;--phase:${-(i * 0.11).toFixed(2)}s;top:${top}vh;z-index:${near ? 3 : 1}`;
    // dust kicked up behind each buffalo as it crosses
    for (let k = 0; k < 7; k++) {
      later((delay + (k / 7) * d) * 1000, () => {
        const pct = (k / 7) * 175 - 40;
        if (pct < -5 || pct > 100) return;
        const sz = rand(9, 16) * s;
        const p = el(layer, 'dust');
        p.style.cssText = `left:${pct}vw;top:calc(${top}vh + ${s * 16}vmin);width:${sz}vmin;height:${sz * 0.7}vmin;z-index:${near ? 2 : 0}`;
      });
    }
  });
  // speed streaks in team colours
  for (let i = 0; i < 9; i++) {
    later(i * 160, () => {
      const st = el(layer, 'bf-streak');
      st.style.cssText = `left:0;top:${rand(44, 92)}vh;width:${rand(18, 32)}vw;--c:${i % 2 ? m.accent : m.secondary}`;
    });
  }
}

function eagle(fx, m) {
  const layer = el(fx, 'scene-layer');
  layer.style.setProperty('--glow', m.secondary);
  // wind lines first, so the eagle seems to come out of them
  for (let i = 0; i < 10; i++) {
    later(i * 110, () => {
      const w = el(layer, 'eg-wind');
      w.style.cssText = `left:${rand(-10, 60)}vw;top:${rand(12, 70)}vh;width:${rand(14, 26)}vw`;
    });
  }
  el(layer, 'eg-fly', eagleSvg(m.accent));
  // feathers shed along the dive
  for (let i = 0; i < 9; i++) {
    later(450 + i * 120, () => {
      const f = el(layer, 'feather', featherSvg());
      f.style.cssText = `left:${15 + i * 7 + rand(-3, 3)}vw;top:${rand(30, 48)}vh;--dx:${rand(-8, 8)}vw;--r0:${rand(-60, 60)}deg`;
    });
  }
}

function splashAt(layer, xVw, yVh, color, count = 22) {
  const ring = el(layer, 'foam');
  ring.style.cssText = `left:${xVw}vw;top:${yVh}vh;width:22vmin;height:22vmin`;
  for (let i = 0; i < count; i++) {
    const d = el(layer, 'drop');
    const sz = rand(1.2, 2.8);
    d.style.cssText = `left:${xVw + rand(-3, 3)}vw;top:${yVh}vh;width:${sz}vmin;height:${sz * 1.25}vmin;--dx:${rand(-14, 14)}vw;--dy:${rand(8, 24)}vh;--c:${color}`;
  }
}

function dolphins(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  layer.style.setProperty('--glow', 'rgba(255,255,255,.6)');
  const water = el(layer, 'water');
  water.style.zIndex = 5;
  el(water, 'wave back', waveSvg(m.accent, '#00525a'));
  el(water, 'wave', waveSvg('#3fc1c9', m.accent));

  const jumps = [
    // [id, delay s, duration s, x0, x1, apex, scale]
    ['a', 0.25, 1.55, '-6vw', '74vw', '-46vh', 1],
    ['b', 0.65, 1.45, '6vw', '82vw', '-32vh', 0.72],
  ];
  jumps.forEach(([id, delay, d, x0, x1, apex, s]) => {
    const x = el(layer, 'dp-x', `<div class="dp-y"><div class="dp-r">${dolphinSvg(id)}</div></div>`);
    x.style.cssText += `--delay:${delay}s;--d:${d}s;--x0:${x0};--x1:${x1};--apex:${apex};width:calc(max(30vw,20vh) * ${s});z-index:${s < 1 ? 3 : 4}`;
    // splash out of the water, then back in
    const ox = parseFloat(x0) + 12 * s, ix = parseFloat(x1) + 14 * s;
    later(delay * 1000 + 60, () => { splashAt(layer, ox, 80, m.accent, 18); sfx && sfx.splash(); });
    later((delay + d) * 1000 - 120, () => { splashAt(layer, ix, 80, m.accent, 26); sfx && sfx.splash(); });
  });
  // orange sparkle on the crest, Dolphins' second colour
  for (let i = 0; i < 6; i++) {
    later(900 + i * 70, () => {
      const d = el(layer, 'drop');
      d.style.cssText = `left:${30 + i * 4}vw;top:30vh;width:1.4vmin;height:1.4vmin;--dx:${rand(-6, 6)}vw;--dy:${rand(4, 10)}vh;--c:${m.secondary}`;
    });
  }
}

// ---------- sounds (built from the overlay's own synth helpers) ----------

const SOUNDS = {
  stampede(s) {
    // rolling hoof thunder that builds and fades
    for (let i = 0; i < 16; i++) {
      const v = 0.07 + 0.11 * Math.sin((Math.PI * i) / 16);
      s.tone(70 + Math.random() * 25, 0.16, 'sine', v, i * 0.11, 38);
      s.noise(0.09, v * 0.6, i * 0.11 + 0.05, 500);
    }
    s.noise(1.8, 0.05, 0, 260);
  },
  eagle(s) {
    s.whoosh(0, 0.14);
    // screech: high sweep with a wobble
    s.tone(2300, 0.5, 'sawtooth', 0.05, 0.35, 1500);
    s.tone(2600, 0.45, 'square', 0.025, 0.37, 1700);
    s.tone(2100, 0.35, 'sawtooth', 0.04, 0.9, 1400);
    s.whoosh(0.95, 0.1);
  },
  dolphins(s) {
    // a few clicks; the splashes are timed with the jumps
    for (let i = 0; i < 5; i++) s.tone(1800 + i * 120, 0.03, 'square', 0.03, 0.9 + i * 0.05, 2400);
  },
};

export const SCENES = {
  BUF: { run: stampede, sound: SOUNDS.stampede },
  PHI: { run: eagle, sound: SOUNDS.eagle },
  MIA: { run: dolphins, sound: SOUNDS.dolphins },
};

export function runScene(code, fx, m, sfx) {
  const sc = SCENES[code];
  if (!sc) return false;
  addCss();
  sc.run(fx, m, sfx);
  if (sfx) { try { sc.sound(sfx); } catch (e) { /* sound is optional */ } }
  return true;
}
