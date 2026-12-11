// Team-themed "TAKEN!" scenes for team-alerts.html.
// Everything is drawn in code (SVG + CSS) in each team's colours, so there is no art to buy or host.
// A team listed in SCENES plays its own scene; every other team keeps the logo fly-across.
// Each scene runs about 2.5 s inside the alert's 3.3 s slot; the logo pop/shatter and the
// "TEAM TAKEN!" label from team-alerts.html still play on top.

const CSS = `
.scene-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:4}
.scene-shake{animation:sc-shake .11s linear 0s 18}
@keyframes sc-shake{0%{transform:translate(0,0)}25%{transform:translate(.5vmin,-.35vmin)}50%{transform:translate(-.45vmin,.3vmin)}75%{transform:translate(.35vmin,.45vmin)}100%{transform:translate(0,0)}}
.sc-svg{display:block;width:100%;height:auto;overflow:visible}
.sc-burst{position:absolute;left:50%;top:43%;width:2vmin;height:2vmin;border-radius:50%;transform:translate(-50%,-50%);border:1.2vmin solid var(--c);animation:sc-burst .7s ease-out forwards}
@keyframes sc-burst{to{width:80vmin;height:80vmin;opacity:0;border-width:.2vmin}}

/* ---------- Bills: charging blue buffalo with the red streak ---------- */
.bf-run{position:absolute;left:0;width:calc(var(--s) * max(26vw,16vh));transform:translateX(-45vw);animation:bf-run var(--d) linear var(--delay) forwards;filter:drop-shadow(0 1.4vmin 1vmin rgba(0,0,0,.5))}
.bf-bob{animation:bf-bob .32s ease-in-out infinite alternate;animation-delay:var(--phase)}
.bf-leg{transform-box:view-box;animation:bf-leg .32s ease-in-out infinite alternate;animation-delay:var(--phase)}
.bf-leg.b{animation-delay:calc(var(--phase) - .32s)}
@keyframes bf-run{from{transform:translateX(-45vw)}to{transform:translateX(135vw)}}
@keyframes bf-bob{from{transform:translateY(0) rotate(2deg)}to{transform:translateY(-6%) rotate(-2.5deg)}}
@keyframes bf-leg{from{transform:rotate(32deg)}to{transform:rotate(-32deg)}}
.dust{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(214,186,140,.85) 0%,rgba(170,140,100,.55) 45%,rgba(150,120,90,0) 72%);animation:dust 1.3s ease-out forwards}
@keyframes dust{0%{transform:scale(.3);opacity:.95}100%{transform:translate(-6vw,-5vh) scale(1.8);opacity:0}}

/* ---------- Eagles: midnight-green eagle swoop ---------- */
.eg-fly{position:absolute;left:0;top:4vh;width:max(52vw,34vh);animation:eg-fly 2.3s cubic-bezier(.35,.05,.45,1) .05s forwards;transform:translate(-60vw,-12vh) rotate(22deg) scale(.55);filter:drop-shadow(0 0 1.2vmin rgba(255,255,255,.55)) drop-shadow(0 2vmin 1.4vmin rgba(0,0,0,.5))}
@keyframes eg-fly{
  0%{transform:translate(-60vw,-12vh) rotate(24deg) scale(.55)}
  38%{transform:translate(18vw,24vh) rotate(4deg) scale(1.08)}
  55%{transform:translate(36vw,25vh) rotate(-6deg) scale(1.16)}
  100%{transform:translate(125vw,-36vh) rotate(-24deg) scale(.7)}
}
.eg-wing{transform-box:view-box;transform-origin:150px 96px;animation:eg-flap .42s ease-in-out 0s 3,eg-glide .5s ease-out 1.26s forwards}
.eg-wing.far{animation-delay:.04s,1.3s}
@keyframes eg-flap{0%{transform:scaleY(1)}50%{transform:scaleY(-.45) skewX(-8deg)}100%{transform:scaleY(1)}}
@keyframes eg-glide{from{transform:scaleY(1)}to{transform:scaleY(.85) rotate(-4deg)}}
.eg-wind{position:absolute;height:.45vmin;border-radius:99px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent);animation:eg-wind .7s ease-out forwards}
@keyframes eg-wind{from{transform:translateX(0) scaleX(.3);opacity:0}25%{opacity:.85}to{transform:translateX(38vw) scaleX(1);opacity:0}}
.feather{position:absolute;width:max(3.4vw,2.2vh);animation:feather 1.6s ease-in forwards}
@keyframes feather{
  0%{transform:translate(0,0) rotate(var(--r0));opacity:0}
  10%{opacity:1}
  35%{transform:translate(calc(var(--dx) * .35),6vh) rotate(calc(var(--r0) + 50deg))}
  65%{transform:translate(calc(var(--dx) * .7),13vh) rotate(calc(var(--r0) - 30deg))}
  100%{transform:translate(var(--dx),22vh) rotate(calc(var(--r0) + 40deg));opacity:0}
}

/* ---------- Dolphins: aqua dolphins leaping past the orange sun ---------- */
.water{position:absolute;left:-5vw;right:-5vw;bottom:0;height:24vh;transform:translateY(105%);animation:water-in .45s ease-out forwards,water-out .55s ease-in 2.45s forwards}
@keyframes water-in{to{transform:translateY(0)}}
@keyframes water-out{from{transform:translateY(0)}to{transform:translateY(105%)}}
.wave{position:absolute;left:0;bottom:0;width:200%;height:100%;animation:wave-x 1.6s linear infinite}
.wave.back{animation-duration:2.3s;animation-direction:reverse;opacity:.75;bottom:2vh}
@keyframes wave-x{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.sun{position:absolute;left:50%;bottom:10vh;width:min(62vw,62vh);transform:translate(-50%,60%) scale(.6);opacity:0;animation:sun-up .6s ease-out .1s forwards,sun-down .5s ease-in 2.4s forwards}
.sun .rays{transform-box:view-box;transform-origin:100px 100px;animation:sun-spin 6s linear infinite}
@keyframes sun-up{to{transform:translate(-50%,25%) scale(1);opacity:1}}
@keyframes sun-down{from{transform:translate(-50%,25%) scale(1);opacity:1}to{transform:translate(-50%,70%) scale(.8);opacity:0}}
@keyframes sun-spin{to{transform:rotate(360deg)}}
.dp-x{position:absolute;left:0;top:72vh;width:max(30vw,20vh);animation:dp-x var(--d) linear var(--delay) both}
.dp-y{animation:dp-y var(--d) linear var(--delay) both}
.dp-r{animation:dp-r var(--d) linear var(--delay) both;filter:drop-shadow(0 1.5vmin 1.2vmin rgba(0,0,0,.4))}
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

/* ---------- Chiefs: the arrowhead logo fired like an arrow ---------- */
.ar-fly{position:absolute;left:50%;top:43%;width:0;height:0;animation:ar-fly .55s cubic-bezier(.3,.1,.6,1) .15s both}
@keyframes ar-fly{from{transform:translateX(-140vw)}to{transform:translateX(0)}}
.ar-wob{position:absolute;left:0;top:0;transform-origin:0 0;animation:ar-wob .7s ease-out .7s both}
@keyframes ar-wob{0%{transform:rotate(0)}15%{transform:rotate(-7deg)}30%{transform:rotate(5deg)}45%{transform:rotate(-3.5deg)}60%{transform:rotate(2deg)}75%{transform:rotate(-1deg)}100%{transform:rotate(0)}}
.ar-shaft{position:absolute;right:calc(min(9vw,95px) - 1vmin);top:-.7vmin;width:52vw;height:1.4vmin;border-radius:1vmin;background:linear-gradient(180deg,#f5d9a0,#b8863b 55%,#7a5520);box-shadow:0 0 1vmin rgba(0,0,0,.5);animation:ar-fade .3s ease-in 1.4s forwards}
.ar-fletch{position:absolute;left:-1vmin;top:50%;width:12vw;transform:translateY(-50%)}
.ar-head{position:absolute;left:0;top:0;width:min(20vw,210px);height:min(20vw,210px);object-fit:contain;transform:translate(-55%,-50%);filter:drop-shadow(0 0 1.4vmin rgba(255,184,28,.9)) drop-shadow(0 1vmin .8vmin rgba(0,0,0,.5));animation:ar-fade .25s ease-in 1.42s forwards}
@keyframes ar-fade{to{opacity:0}}
.ar-trail{position:absolute;height:.6vmin;border-radius:99px;background:linear-gradient(90deg,transparent,var(--c));animation:ar-trail .45s ease-out forwards}
@keyframes ar-trail{from{opacity:0;transform:scaleX(.2);transform-origin:right}30%{opacity:1}to{opacity:0;transform:scaleX(1)}}
.spark{position:absolute;left:50%;top:43%;width:1.2vmin;height:1.2vmin;border-radius:50%;background:var(--c);box-shadow:0 0 1.4vmin var(--c);animation:spark .7s ease-out forwards}
@keyframes spark{to{transform:translate(var(--dx),var(--dy)) scale(.3);opacity:0}}

/* ---------- Packers: cheesehead crowd ---------- */
.crowd{position:absolute;left:-2vw;right:-2vw;bottom:0;display:flex;align-items:flex-end;justify-content:space-around;transform:translateY(100%);animation:crowd-in .45s cubic-bezier(.2,.9,.3,1.2) var(--delay) forwards,crowd-out .5s ease-in 2.5s forwards}
.crowd.back{filter:brightness(.62);bottom:9vh;z-index:1}
.crowd.front{z-index:2}
@keyframes crowd-in{to{transform:translateY(0)}}
@keyframes crowd-out{from{transform:translateY(0)}to{transform:translateY(105%)}}
.fan{width:var(--w);animation:fan-bounce var(--t) ease-in-out infinite alternate;animation-delay:var(--ph)}
@keyframes fan-bounce{from{transform:translateY(0)}to{transform:translateY(-12%)}}
.fan-arm{transform-box:view-box;animation:fan-wave var(--t) ease-in-out infinite alternate;animation-delay:var(--ph)}
.fan-arm.r{animation-direction:alternate-reverse}
@keyframes fan-wave{from{transform:rotate(-22deg)}to{transform:rotate(18deg)}}
.cheese{position:absolute;width:max(4.5vw,3vh);animation:cheese 1.4s cubic-bezier(.25,.7,.5,1) forwards}
@keyframes cheese{
  0%{transform:translate(0,0) rotate(0);opacity:1}
  45%{transform:translate(calc(var(--dx) * .5),calc(var(--dy) * -1)) rotate(calc(var(--r) * .5))}
  100%{transform:translate(var(--dx),20vh) rotate(var(--r));opacity:0}
}

/* ---------- Cowboys: star cheer squad ---------- */
.squad{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;justify-content:center;gap:1vw;transform:translateY(100%);animation:crowd-in .45s cubic-bezier(.2,.9,.3,1.15) .05s forwards,crowd-out .5s ease-in 2.5s forwards;z-index:2}
.cheer{width:max(15vw,13vh);margin:0 -1.2vw}
.ch-kick{transform-box:view-box;animation:ch-kick .5s ease-in-out var(--k) 2 alternate}
@keyframes ch-kick{0%{transform:rotate(0)}100%{transform:rotate(var(--kd))}}
.ch-arm{transform-box:view-box;animation:ch-pom .18s ease-in-out infinite alternate;animation-delay:var(--ph)}
@keyframes ch-pom{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
.beam{position:absolute;bottom:0;width:30vw;height:130vh;transform-origin:50% 100%;background:linear-gradient(0deg,rgba(255,255,255,.0),rgba(255,255,255,.28) 40%,rgba(255,255,255,0));clip-path:polygon(45% 100%,55% 100%,100% 0,0 0);animation:beam 2.6s ease-in-out forwards;z-index:0}
@keyframes beam{0%{transform:rotate(var(--a0));opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:rotate(var(--a1));opacity:0}}
.star-fall{position:absolute;width:max(3.4vw,2.4vh);animation:star-fall 1.8s ease-in forwards}
@keyframes star-fall{0%{transform:translateY(-10vh) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(80vh) rotate(var(--r));opacity:.2}}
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
const pick = (a) => a[Math.floor(Math.random() * a.length)];
let uid = 0;
const SKIN = ['#f1c7a5', '#e0ac85', '#c68a62', '#a56b45', '#7b4a2d', '#5a3521'];

function burst(layer, color) {
  const b = el(layer, 'sc-burst');
  b.style.setProperty('--c', color);
}
function sparks(layer, colors, n = 18) {
  for (let i = 0; i < n; i++) {
    const s = el(layer, 'spark');
    const a = (Math.PI * 2 * i) / n + rand(-0.2, 0.2), d = rand(14, 30);
    s.style.cssText = `--c:${pick(colors)};--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin`;
  }
}

// ---------- artwork (all facing right) ----------

// Bills: blue buffalo with a white outline and a red streak running back from the horn, like the team mark.
function buffaloSvg(near) {
  const id = 'bf' + ++uid;
  const top = near ? '#3b74e0' : '#22489a', bot = near ? '#00338D' : '#0b2160';
  const legC = near ? '#002a77' : '#081a4d', farLeg = near ? '#001f5c' : '#06133a';
  const L = (x, cls, color) => `<g class="bf-leg ${cls}" style="transform-origin:${x + 7}px 98px">
      <path d="M${x} 94 L${x + 15} 94 L${x + 13} 112 L${x + 14} 128 L${x + 3} 128 L${x + 2} 112 Z" fill="${color}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${x + 2} 126 L${x + 15} 126 L${x + 15} 133 L${x + 1} 133 Z" fill="#0b0b12"/></g>`;
  return `<svg class="sc-svg" viewBox="-60 0 300 140" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
      <linearGradient id="${id}s" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#e01a3c"/><stop offset=".7" stop-color="#C60C30"/><stop offset="1" stop-color="#C60C30" stop-opacity="0"/></linearGradient>
    </defs>
    ${L(64, 'a', farLeg)}${L(152, 'b', farLeg)}
    <path d="M40 66 C30 68 24 80 26 96" stroke="${bot}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M26 92 C20 98 22 108 28 110 C32 104 32 98 26 92 Z" fill="${bot}" stroke="#fff" stroke-width="1.5"/>
    <path d="M38 70 C34 52 46 44 66 46 C88 44 104 34 120 22 C136 12 156 12 168 24 C176 32 182 42 188 50 C198 52 210 58 216 68 C222 78 222 90 214 96 C206 100 196 98 190 92 C184 100 176 110 168 112 C162 106 160 100 158 96 C150 100 140 102 128 100 C108 104 82 102 66 98 C50 96 40 86 38 70 Z" fill="url(#${id})" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M120 22 C136 12 156 12 168 24 C176 32 182 42 188 50 C186 70 180 96 168 112 C162 106 160 100 158 96 L146 84 L152 76 L138 70 L144 60 L130 52 L136 42 L124 36 Z" fill="${top}" opacity=".55"/>
    <path d="M134 30 l6 6 M146 24 l5 7 M158 28 l4 7 M150 44 l6 5 M164 40 l5 7 M160 58 l6 5 M172 54 l4 7 M168 72 l5 6 M176 84 l3 7" stroke="#0a1f55" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="78" cy="66" rx="22" ry="12" fill="#fff" opacity=".12"/>
    <path d="M212 60 C160 44 90 50 -10 70 C60 74 130 72 206 72 C212 70 214 64 212 60 Z" fill="url(#${id}s)" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M200 60 C196 48 204 36 218 32 C212 42 212 50 214 60 Z" fill="#f3ead2" stroke="#fff" stroke-width="1.4"/>
    <circle cx="205" cy="73" r="3.4" fill="#fff"/><circle cx="206" cy="73" r="1.7" fill="#0b0b12"/>
    <path d="M198 66 L211 69" stroke="#0a1f55" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="216" cy="89" rx="2" ry="1.4" fill="#0b0b12"/>
    ${L(82, 'b', legC)}${L(140, 'a', legC)}
  </svg>`;
}

// Eagles: midnight green, silver and black, white head, fierce brow.
function eagleSvg() {
  const id = 'eg' + ++uid;
  const feather = (x, y, ang, len, w, fill, stroke = '#0b1416') =>
    `<path d="M0 ${-w} C${len * 0.6} ${-w} ${len} ${-w * 0.35} ${len} 0 C${len} ${w * 0.35} ${len * 0.6} ${w} 0 ${w} Z" transform="translate(${x} ${y}) rotate(${ang})" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
  const wing = (far) => {
    const dark = far ? '#002a2f' : '#004C54', mid = far ? '#13393c' : '#0d6b74', silver = far ? '#7c8487' : '#A5ACAF';
    let s = '';
    for (let i = 0; i < 7; i++) s += feather(84, 40, 196 + i * 7.5, 74 - i * 3, 6.5, i % 2 ? dark : mid);
    for (let i = 0; i < 7; i++) {
      const t = i / 6, x = 88 + t * 56, y = 44 + t * 48;
      s += feather(x, y, 160 - t * 14, 46 - t * 8, 7, i % 2 ? mid : dark);
    }
    s += `<path d="M152 96 C134 70 110 44 82 34 C78 40 80 46 86 50 C108 62 128 80 140 100 Z" fill="${dark}" stroke="#0b1416" stroke-width="1.4"/>`;
    s += `<path d="M150 92 C134 68 110 44 82 34" stroke="${silver}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M138 84 C124 66 108 52 92 44" stroke="${silver}" stroke-width="2" fill="none" opacity=".7"/>`;
    return s;
  };
  return `<svg class="sc-svg" viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d6b74"/><stop offset="1" stop-color="#00343a"/></linearGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9ced1"/></linearGradient></defs>
    <g class="eg-wing far">${wing(true)}</g>
    ${feather(84, 100, 172, 52, 7, '#f4f5f4', '#5d6467')}${feather(84, 104, 180, 58, 7, '#ffffff', '#5d6467')}${feather(84, 108, 188, 52, 7, '#e9ecee', '#5d6467')}
    <path d="M80 104 C96 86 142 80 176 86 C190 90 194 102 186 110 C164 122 116 124 80 112 Z" fill="url(#${id})" stroke="#0b1416" stroke-width="1.6"/>
    <path d="M100 104 C120 96 150 94 172 98" stroke="#A5ACAF" stroke-width="1.6" fill="none" opacity=".6"/>
    <path d="M132 112 L127 128 L121 132 M132 112 L131 130 L127 135 M142 112 L140 129 L134 133" stroke="#e6b422" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M168 98 C168 78 184 64 202 66 C210 67 214 70 216 74 L214 92 C204 102 184 104 168 98 Z" fill="url(#${id}h)" stroke="#0b1416" stroke-width="1.8"/>
    <path d="M172 94 L160 88 L169 85 L158 79 L171 78" fill="#fff" stroke="#0b1416" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M212 72 C226 70 238 78 237 90 C236 96 232 99 228 98 C230 93 228 89 224 88 L214 92 Z" fill="#dfe3e6" stroke="#0b1416" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M214 88 L225 88" stroke="#0b1416" stroke-width="1.4"/>
    <path d="M205 79 L213 81 C212 85 207 86 205 83 Z" fill="#e6b422" stroke="#0b1416" stroke-width="1"/>
    <circle cx="209" cy="82" r="1.3" fill="#0b1416"/>
    <path d="M193 74 L215 80" stroke="#0b1416" stroke-width="4" stroke-linecap="round"/>
    <g class="eg-wing near">${wing(false)}</g>
  </svg>`;
}

function featherSvg() {
  return `<svg class="sc-svg" viewBox="0 0 40 14"><path d="M2 7 C10 0 28 0 38 7 C28 14 10 14 2 7 Z" fill="#004C54" stroke="#A5ACAF" stroke-width=".8"/><path d="M2 7 L38 7" stroke="#e8ecee" stroke-width="1"/></svg>`;
}

// Dolphins: aqua bottlenose with a white belly.
function dolphinSvg() {
  const id = 'dp' + ++uid;
  const fin = '#007a82';
  return `<svg class="sc-svg" viewBox="0 0 240 110" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#006d74"/><stop offset=".35" stop-color="#008E97"/><stop offset=".62" stop-color="#3fc1c9"/><stop offset=".8" stop-color="#eefafb"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
    <path d="M44 60 C30 52 18 40 6 34 C14 46 16 54 18 60 C16 66 14 74 6 86 C18 80 30 68 44 62 Z" fill="${fin}" stroke="#00474d" stroke-width="1.4"/>
    <path d="M40 55 C70 45 96 38 114 37 C116 26 112 14 104 6 C124 10 138 22 146 36 C166 36 184 34 196 38 C206 41 211 46 209 53 L228 55 C234 56 234 61 228 62 L207 64 C190 73 150 80 110 76 C80 72 58 67 40 62 Z" fill="url(#${id})" stroke="#00474d" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M120 42 C150 40 180 40 198 44" stroke="#9fe6ea" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/>
    <path d="M150 70 C150 82 144 92 134 98 C150 94 160 84 162 72 Z" fill="${fin}" stroke="#00474d" stroke-width="1.2"/>
    <path d="M207 64 C213 65 221 63 228 61" stroke="#00474d" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="190" cy="50" r="3.4" fill="#062326"/><circle cx="191" cy="49" r="1.1" fill="#fff"/>
  </svg>`;
}

function sunSvg(color) {
  let rays = '';
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    rays += `<path d="M100 100 L${100 + Math.cos(a - 0.09) * 100} ${100 + Math.sin(a - 0.09) * 100} L${100 + Math.cos(a + 0.09) * 100} ${100 + Math.sin(a + 0.09) * 100} Z" fill="${color}" opacity=".85"/>`;
  }
  return `<svg class="sc-svg" viewBox="0 0 200 200"><g class="rays">${rays}</g><circle cx="100" cy="100" r="46" fill="${color}" stroke="#fff" stroke-width="4"/></svg>`;
}

function waveSvg(top, bottom) {
  const id = 'wv' + ++uid;
  const seg = 'c 50 -26 100 -26 150 0 c 50 26 100 26 150 0';
  return `<svg viewBox="0 0 1200 200" preserveAspectRatio="none" style="width:100%;height:100%;display:block">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <path d="M0 40 ${seg} ${seg} ${seg} ${seg} L1200 200 L0 200 Z" fill="url(#${id})"/>
    <path d="M0 40 ${seg} ${seg} ${seg} ${seg}" stroke="rgba(255,255,255,.85)" stroke-width="6" fill="none"/>
  </svg>`;
}

function fletchingSvg(c1, c2) {
  return `<svg class="sc-svg" viewBox="0 0 120 50"><path d="M10 25 L40 2 L110 2 L84 25 Z" fill="${c1}" stroke="#fff" stroke-width="2"/><path d="M10 25 L40 48 L110 48 L84 25 Z" fill="${c2}" stroke="#fff" stroke-width="2"/><path d="M4 25 L116 25" stroke="#7a5520" stroke-width="5"/></svg>`;
}

// Packers: a fan in a green or gold jersey wearing a cheese wedge hat.
function fanSvg(jersey, trim, skin, armsUp) {
  const holes = '<ellipse cx="22" cy="22" rx="3" ry="2.4" fill="#d99a00"/><ellipse cx="34" cy="16" rx="2.2" ry="1.8" fill="#d99a00"/><ellipse cx="40" cy="25" rx="2.6" ry="2" fill="#d99a00"/>';
  const arm = (side) => {
    const sx = side === 'l' ? 16 : 44, hx = side === 'l' ? (armsUp ? 4 : 8) : (armsUp ? 56 : 52), hy = armsUp ? 6 : 26;
    return `<g class="fan-arm ${side}" style="transform-origin:${sx}px 58px"><path d="M${sx} 58 L${hx} ${hy}" stroke="${jersey}" stroke-width="9" stroke-linecap="round"/><path d="M${(sx + hx * 2) / 3} ${(58 + hy * 2) / 3} L${hx} ${hy}" stroke="${skin}" stroke-width="7" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="5" fill="${skin}"/></g>`;
  };
  return `<svg class="sc-svg" viewBox="0 0 60 130" xmlns="http://www.w3.org/2000/svg">
    ${arm('l')}${arm('r')}
    <path d="M12 60 Q30 50 48 60 L52 130 L8 130 Z" fill="${jersey}"/>
    <path d="M10 78 L50 78 M10 84 L50 84" stroke="${trim}" stroke-width="3"/>
    <path d="M24 56 L30 64 L36 56" stroke="${trim}" stroke-width="2.4" fill="none"/>
    <circle cx="30" cy="42" r="11" fill="${skin}"/>
    <circle cx="25.5" cy="40" r="2.2" fill="#fff"/><circle cx="34.5" cy="40" r="2.2" fill="#fff"/>
    <circle cx="25.8" cy="40.4" r="1.2" fill="#111"/><circle cx="34.2" cy="40.4" r="1.2" fill="#111"/>
    <path d="M24.5 45.5 Q30 53 35.5 45.5 Z" fill="#5a1a12" stroke="#3a0e08" stroke-width=".6"/>
    <path d="M26 46 L34 46" stroke="#fff" stroke-width="1.2"/>
    <path d="M12 34 L48 34 L46 26 L20 8 Z" fill="#FFC72C" stroke="#b37f00" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M12 34 L20 8 L14 12 L8 32 Z" fill="#f0b300" stroke="#b37f00" stroke-width="1.2" stroke-linejoin="round"/>
    ${holes}
  </svg>`;
}

function cheeseSvg() {
  return `<svg class="sc-svg" viewBox="0 0 50 34"><path d="M2 30 L48 30 L44 18 L10 4 Z" fill="#FFC72C" stroke="#b37f00" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="18" cy="20" rx="3.5" ry="2.6" fill="#d99a00"/><ellipse cx="32" cy="24" rx="2.6" ry="2" fill="#d99a00"/><ellipse cx="38" cy="16" rx="2" ry="1.6" fill="#d99a00"/></svg>`;
}

function starPath(cx, cy, r, inner = 0.42) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * inner : r;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) + ' ';
  }
  return d + 'Z';
}

// Cowboys: a generic cheerleader in navy and silver with a star on the top.
function cheerSvg(skin, hair, kickRight) {
  const pom = (x, y, c) => {
    let s = `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`;
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s += `<path d="M${x} ${y} L${x + Math.cos(a) * 13} ${y + Math.sin(a) * 13}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; }
    return s;
  };
  const arm = (side, ph) => {
    const sx = side === 'l' ? 22 : 38, hx = side === 'l' ? 6 : 54;
    return `<g class="ch-arm" style="transform-origin:${sx}px 40px;--ph:${ph}s"><path d="M${sx} 40 L${hx} 12" stroke="${skin}" stroke-width="5.5" stroke-linecap="round"/>${pom(hx, 10, side === 'l' ? '#c4cbd1' : '#003594')}</g>`;
  };
  const leg = (x, kick) => `<g class="${kick ? 'ch-kick' : ''}" style="transform-origin:${x}px 82px"><path d="M${x} 82 L${x} 124" stroke="${skin}" stroke-width="7.5" stroke-linecap="round"/><path d="M${x - 3.5} 116 L${x + 3.5} 116 L${x + 4} 132 L${x - 4} 132 Z" fill="#fff" stroke="#9aa3a8" stroke-width="1"/></g>`;
  return `<svg class="sc-svg" viewBox="-10 -6 80 140" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 16 C16 18 12 30 16 40 C20 36 22 28 24 22 Z" fill="${hair}"/>
    ${arm('l', rand(0, 0.18).toFixed(2))}${arm('r', rand(0, 0.18).toFixed(2))}
    ${leg(26, !kickRight)}${leg(34, kickRight)}
    <path d="M20 34 L40 34 L38 62 L22 62 Z" fill="#041E42" stroke="#c4cbd1" stroke-width="1.4"/>
    <path d="${starPath(30, 47, 7)}" fill="#fff"/>
    <path d="M20 62 L40 62 L47 82 L13 82 Z" fill="#c4cbd1" stroke="#fff" stroke-width="1"/>
    <path d="M22 66 L38 66" stroke="#003594" stroke-width="2.2"/>
    <circle cx="30" cy="22" r="9.5" fill="${skin}"/>
    <path d="M20 20 C20 10 40 8 40 20 C36 15 26 15 20 20 Z" fill="${hair}"/>
    <path d="M26.5 22 l1 0 M33 22 l1 0" stroke="#111" stroke-width="2" stroke-linecap="round"/>
    <path d="M26 26 Q30 30 34 26" stroke="#8a2a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function starSvg(c) {
  return `<svg class="sc-svg" viewBox="0 0 40 40"><path d="${starPath(20, 20, 18)}" fill="${c}" stroke="#fff" stroke-width="2"/></svg>`;
}

// ---------- scenes ----------

function stampede(fx, m) {
  fx.classList.add('scene-shake');
  const layer = el(fx, 'scene-layer');
  const herd = [
    // [size, top (vh), delay (s), duration (s), near?]
    [0.60, 48, 0.00, 1.75, 0], [0.66, 52, 0.24, 1.70, 0], [0.62, 46, 0.42, 1.80, 0],
    [0.92, 58, 0.08, 1.55, 1], [1.05, 64, 0.32, 1.50, 1], [0.88, 56, 0.54, 1.55, 1], [1.18, 68, 0.64, 1.45, 1],
  ];
  herd.forEach(([s, top, delay, d, near], i) => {
    const b = el(layer, 'bf-run', `<div class="bf-bob">${buffaloSvg(near)}</div>`);
    b.style.cssText += `--s:${s};--d:${d}s;--delay:${delay}s;--phase:${-(i * 0.11).toFixed(2)}s;top:${top}vh;z-index:${near ? 3 : 1}`;
    for (let k = 0; k < 7; k++) {
      later((delay + (k / 7) * d) * 1000, () => {
        const pct = (k / 7) * 180 - 40;
        if (pct < -5 || pct > 100) return;
        const sz = rand(9, 16) * s;
        const p = el(layer, 'dust');
        p.style.cssText = `left:${pct}vw;top:calc(${top}vh + ${s * 18}vmin);width:${sz}vmin;height:${sz * 0.7}vmin;z-index:${near ? 2 : 0}`;
      });
    }
  });
}

function eagle(fx) {
  const layer = el(fx, 'scene-layer');
  for (let i = 0; i < 10; i++) {
    later(i * 110, () => {
      const w = el(layer, 'eg-wind');
      w.style.cssText = `left:${rand(-10, 60)}vw;top:${rand(12, 70)}vh;width:${rand(14, 26)}vw`;
    });
  }
  el(layer, 'eg-fly', eagleSvg());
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
  const sun = el(layer, 'sun', sunSvg(m.secondary));
  sun.style.zIndex = 0;
  const water = el(layer, 'water');
  water.style.zIndex = 5;
  el(water, 'wave back', waveSvg(m.accent, '#00525a'));
  el(water, 'wave', waveSvg('#3fc1c9', m.accent));
  const jumps = [
    // [delay s, duration s, x0, x1, apex, scale]
    [0.25, 1.55, '-6vw', '74vw', '-46vh', 1],
    [0.65, 1.45, '6vw', '82vw', '-32vh', 0.72],
  ];
  jumps.forEach(([delay, d, x0, x1, apex, s]) => {
    const x = el(layer, 'dp-x', `<div class="dp-y"><div class="dp-r">${dolphinSvg()}</div></div>`);
    x.style.cssText += `--delay:${delay}s;--d:${d}s;--x0:${x0};--x1:${x1};--apex:${apex};width:calc(max(30vw,20vh) * ${s});z-index:${s < 1 ? 3 : 4}`;
    const ox = parseFloat(x0) + 12 * s, ix = parseFloat(x1) + 14 * s;
    later(delay * 1000 + 60, () => { splashAt(layer, ox, 80, m.accent, 18); sfx && sfx.splash(); });
    later((delay + d) * 1000 - 120, () => { splashAt(layer, ix, 80, m.accent, 26); sfx && sfx.splash(); });
  });
}

function chiefsArrow(fx, m, sfx, logo) {
  const layer = el(fx, 'scene-layer');
  const fly = el(layer, 'ar-fly');
  const wob = el(fly, 'ar-wob');
  const shaft = el(wob, 'ar-shaft');
  el(shaft, 'ar-fletch', fletchingSvg(m.accent, m.secondary));
  const head = document.createElement('img');
  head.className = 'ar-head';
  head.alt = '';
  if (logo) logo(head);
  wob.appendChild(head);
  for (let i = 0; i < 8; i++) {
    later(150 + i * 45, () => {
      const t = el(layer, 'ar-trail');
      t.style.cssText = `left:${-10 + i * 6}vw;top:calc(43% + ${rand(-5, 5)}vh);width:${rand(20, 34)}vw;--c:${i % 2 ? m.secondary : m.accent}`;
    });
  }
  later(700, () => { burst(layer, m.secondary); sparks(layer, [m.accent, m.secondary, '#fff']); fx.classList.add('scene-shake'); });
}

function cheeseheads(fx, m) {
  const layer = el(fx, 'scene-layer');
  const row = (cls, n, w, delay) => {
    const r = el(layer, 'crowd ' + cls);
    r.style.setProperty('--delay', delay + 's');
    for (let i = 0; i < n; i++) {
      const green = i % 2 === 0;
      const f = el(r, 'fan', fanSvg(green ? m.accent : m.secondary, green ? m.secondary : m.accent, pick(SKIN), Math.random() > 0.35));
      f.style.cssText = `--w:${w};--t:${rand(0.22, 0.32).toFixed(2)}s;--ph:${-rand(0, 0.3).toFixed(2)}s`;
    }
  };
  row('back', 11, 'max(8vw,7vh)', 0.15);
  row('front', 9, 'max(11vw,9vh)', 0.0);
  for (let i = 0; i < 16; i++) {
    later(350 + i * 70, () => {
      const c = el(layer, 'cheese', cheeseSvg());
      c.style.cssText = `left:${rand(5, 90)}vw;top:72vh;--dx:${rand(-12, 12)}vw;--dy:${rand(30, 55)}vh;--r:${rand(-540, 540)}deg;z-index:3`;
    });
  }
}

function cheerSquad(fx, m) {
  const layer = el(fx, 'scene-layer');
  [['-35deg', '25deg', 10], ['35deg', '-25deg', 70]].forEach(([a0, a1, x]) => {
    const b = el(layer, 'beam');
    b.style.cssText = `left:calc(${x}vw - 15vw);--a0:${a0};--a1:${a1}`;
  });
  const sq = el(layer, 'squad');
  const hairs = ['#2b1a10', '#d9a441', '#5a2e14', '#111', '#a3612c', '#e8c27a'];
  for (let i = 0; i < 6; i++) {
    const c = el(sq, 'cheer', cheerSvg(pick(SKIN), pick(hairs), i % 2 === 0));
    // high kicks roll down the line
    c.querySelectorAll('.ch-kick').forEach((g) => { g.style.setProperty('--k', (0.45 + i * 0.12).toFixed(2) + 's'); g.style.setProperty('--kd', i % 2 === 0 ? '-95deg' : '95deg'); });
  }
  for (let i = 0; i < 22; i++) {
    later(200 + i * 70, () => {
      const s = el(layer, 'star-fall', starSvg(pick([m.accent, m.secondary, '#ffffff'])));
      s.style.cssText = `left:${rand(2, 95)}vw;top:0;--r:${rand(-400, 400)}deg;z-index:3`;
    });
  }
}

// ---------- sounds (built from the overlay's own synth helpers) ----------

function cheer(s) {
  // crowd roar: filtered noise that swells, with some whoops on top
  for (let i = 0; i < 6; i++) s.noise(0.45, 0.05 + 0.03 * Math.sin((Math.PI * i) / 6), i * 0.28, 1400);
  for (let i = 0; i < 5; i++) s.tone(500 + Math.random() * 300, 0.35, 'triangle', 0.035, 0.2 + i * 0.25, 900 + Math.random() * 300);
}

const SOUNDS = {
  stampede(s) {
    for (let i = 0; i < 16; i++) {
      const v = 0.07 + 0.11 * Math.sin((Math.PI * i) / 16);
      s.tone(70 + Math.random() * 25, 0.16, 'sine', v, i * 0.11, 38);
      s.noise(0.09, v * 0.6, i * 0.11 + 0.05, 500);
    }
    s.noise(1.8, 0.05, 0, 260);
  },
  eagle(s) {
    s.whoosh(0, 0.14);
    s.tone(2300, 0.5, 'sawtooth', 0.05, 0.35, 1500);
    s.tone(2600, 0.45, 'square', 0.025, 0.37, 1700);
    s.tone(2100, 0.35, 'sawtooth', 0.04, 0.9, 1400);
    s.whoosh(0.95, 0.1);
  },
  dolphins(s) {
    for (let i = 0; i < 5; i++) s.tone(1800 + i * 120, 0.03, 'square', 0.03, 0.9 + i * 0.05, 2400);
  },
  arrow(s) {
    s.whoosh(0.1, 0.18);
    s.boom(0.7, 0.2);
    // twang as it quivers
    for (let i = 0; i < 5; i++) s.tone(190 - i * 12, 0.1, 'triangle', 0.06 - i * 0.01, 0.74 + i * 0.1, 140);
  },
  cheese(s) { cheer(s); },
  cheer(s) {
    cheer(s);
    for (let i = 0; i < 8; i++) s.noise(0.06, 0.05, 0.3 + i * 0.18, 6000);
  },
};

export const SCENES = {
  BUF: { run: stampede, sound: SOUNDS.stampede },
  PHI: { run: eagle, sound: SOUNDS.eagle },
  MIA: { run: dolphins, sound: SOUNDS.dolphins },
  KC: { run: chiefsArrow, sound: SOUNDS.arrow },
  GB: { run: cheeseheads, sound: SOUNDS.cheese },
  DAL: { run: cheerSquad, sound: SOUNDS.cheer },
};

/** Plays the team's scene and returns true, or returns false when the team has none. */
export function runScene(code, fx, m, sfx, logo) {
  const sc = SCENES[code];
  if (!sc) return false;
  addCss();
  sc.run(fx, m, sfx, logo);
  if (sfx) { try { sc.sound(sfx); } catch (e) { /* sound is optional */ } }
  return true;
}
