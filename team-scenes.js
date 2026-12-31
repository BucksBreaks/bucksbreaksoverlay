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

/* ---------- fans in the stands ---------- */
.stands{position:absolute;left:0;right:0;bottom:0;height:46vh;z-index:0;transform:translateY(100%);
  background:repeating-linear-gradient(180deg,rgba(40,44,52,.92) 0 3.2vh,rgba(70,76,86,.92) 3.2vh 3.8vh);
  border-top:.6vmin solid rgba(255,255,255,.5);animation:crowd-in .4s ease-out forwards,crowd-out .5s ease-in 2.55s forwards}

/* ---------- big cats ---------- */
.claw{position:absolute;width:44vw;height:2.2vmin;border-radius:99px;background:linear-gradient(90deg,transparent,var(--c) 15%,var(--c) 85%,transparent);
  box-shadow:0 0 1.6vmin rgba(0,0,0,.6);transform:rotate(28deg) scaleX(0);transform-origin:left center;animation:claw 1.1s ease-out forwards;z-index:8}
@keyframes claw{0%{transform:rotate(28deg) scaleX(0);opacity:1}18%{transform:rotate(28deg) scaleX(1);opacity:1}75%{opacity:1}100%{transform:rotate(28deg) scaleX(1);opacity:0}}
.pc-x{position:absolute;left:0;top:62vh;width:max(44vw,30vh);animation:pc-x 1.5s linear .1s both}
.pc-y{animation:pc-y 1.5s linear .1s both}
.pc-r{animation:pc-r 1.5s linear .1s both;filter:drop-shadow(0 1.6vmin 1.2vmin rgba(0,0,0,.5))}
.leap .bf-leg{animation:none}
@keyframes pc-x{from{transform:translateX(-50vw)}to{transform:translateX(120vw)}}
@keyframes pc-y{0%{transform:translateY(10vh);animation-timing-function:cubic-bezier(.2,.6,.4,1)}50%{transform:translateY(-38vh);animation-timing-function:cubic-bezier(.6,0,.8,.4)}100%{transform:translateY(8vh)}}
@keyframes pc-r{from{transform:rotate(-24deg)}to{transform:rotate(22deg)}}
.pr-shade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 80%,rgba(0,0,0,0),rgba(0,0,0,.45));opacity:0;animation:fade-io 2.8s ease forwards;z-index:0}
@keyframes fade-io{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}
.pr-walk{position:absolute;left:0;top:56vh;width:max(46vw,32vh);transform:translateX(-32vw);animation:pr-walk 2.7s cubic-bezier(.4,0,.7,1) .05s forwards;filter:drop-shadow(0 0 1.4vmin var(--glow)) drop-shadow(0 1.6vmin 1.2vmin rgba(0,0,0,.55))}
.pr-walk .bf-leg{animation-duration:.55s}
.pr-bob{animation:pr-bob .55s ease-in-out infinite alternate}
@keyframes pr-walk{from{transform:translateX(-32vw)}55%{transform:translateX(34vw)}to{transform:translateX(125vw)}}
@keyframes pr-bob{from{transform:translateY(0)}to{transform:translateY(3%)}}
.tg-pop{position:absolute;left:50%;bottom:0;width:min(64vw,66vh);transform:translate(-50%,105%);animation:tg-up .45s cubic-bezier(.2,.9,.3,1.25) .05s forwards,tg-roar .5s ease-in-out .7s 1,tg-down .45s ease-in 2.4s forwards;filter:drop-shadow(0 0 2vmin rgba(251,79,20,.8))}
.tg-jaw{transform-box:view-box;transform-origin:100px 132px;animation:tg-jaw .5s ease-in-out .7s 1}
@keyframes tg-up{to{transform:translate(-50%,18%)}}
@keyframes tg-roar{0%,100%{transform:translate(-50%,18%) scale(1)}50%{transform:translate(-50%,14%) scale(1.12)}}
@keyframes tg-down{from{transform:translate(-50%,18%)}to{transform:translate(-50%,105%)}}
@keyframes tg-jaw{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.5)}}

/* ---------- Chargers lightning ---------- */
.storm{position:absolute;left:-5vw;right:-5vw;top:-6vh;height:30vh;background:radial-gradient(ellipse at 50% 0%,rgba(10,20,40,.95),rgba(10,20,40,.6) 50%,rgba(10,20,40,0) 75%);opacity:0;animation:fade-io 2.6s ease forwards;z-index:1}
.bolt-fall{position:absolute;top:0;width:max(8vw,6vh);height:88vh;transform-origin:top;animation:bolt-fall .7s ease-out forwards;z-index:3;filter:drop-shadow(0 0 2vmin var(--c)) drop-shadow(0 0 4vmin #fff)}
.bolt-fall .sc-svg{width:100%;height:100%}
@keyframes bolt-fall{0%{transform:scaleY(0);opacity:1}22%{transform:scaleY(1);opacity:1}35%{opacity:.4}45%{opacity:1}100%{transform:scaleY(1);opacity:0}}
.bolt-flash{position:absolute;inset:0;background:var(--c);opacity:0;animation:bolt-flash .35s ease-out forwards;z-index:2}
@keyframes bolt-flash{0%{opacity:0}20%{opacity:.45}100%{opacity:0}}

/* ---------- Jets ---------- */
.jet-fly{position:absolute;left:0;top:0;width:max(40vw,28vh);transform:translate(-60vw,70vh) rotate(-14deg);animation:jet-fly 1.7s cubic-bezier(.45,0,.75,1) .1s forwards;filter:drop-shadow(0 1.6vmin 1.2vmin rgba(0,0,0,.45))}
@keyframes jet-fly{from{transform:translate(-60vw,70vh) rotate(-14deg)}to{transform:translate(130vw,4vh) rotate(-14deg)}}
.jet-trail{position:absolute;right:97%;top:44%;width:110vw;height:3vmin;border-radius:99px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.85) 70%,var(--c));filter:blur(.4vmin)}

/* ---------- Buccaneers pirate ship ---------- */
.ship-sail{position:absolute;left:0;bottom:6vh;width:max(42vw,32vh);transform:translateX(-30vw);animation:ship-sail 2.8s linear .05s forwards}
.ship-rock{transform-origin:50% 90%;animation:ship-rock .9s ease-in-out infinite alternate;filter:drop-shadow(0 1.6vmin 1.2vmin rgba(0,0,0,.45))}
@keyframes ship-sail{from{transform:translateX(-30vw)}to{transform:translateX(110vw)}}
@keyframes ship-rock{from{transform:rotate(-3deg) translateY(0)}to{transform:rotate(3deg) translateY(-2%)}}
.smoke{position:absolute;width:7vmin;height:7vmin;border-radius:50%;background:radial-gradient(circle,rgba(230,230,230,.95),rgba(160,160,160,.6) 55%,rgba(120,120,120,0) 72%);animation:smoke 1s ease-out forwards}
@keyframes smoke{from{transform:translate(-50%,-50%) scale(.3);opacity:1}to{transform:translate(-50%,-50%) translate(4vw,-6vh) scale(2.4);opacity:0}}
.cannonball{position:absolute;width:2.4vmin;height:2.4vmin;border-radius:50%;background:radial-gradient(circle at 35% 35%,#777,#111);animation:cannonball .9s cubic-bezier(.2,.6,.6,1) forwards}
@keyframes cannonball{0%{transform:translate(0,0)}50%{transform:translate(22vw,-26vh)}100%{transform:translate(44vw,10vh);opacity:0}}
`;

let cssAdded = false;
function addCss() {
  if (cssAdded) return;
  const s = document.createElement('style');
  s.textContent = CSS + CSS_REAL + CSS_OBJ;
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
// Birds share one drawing; each team gets its own palette (and the cardinal a crest and mask).
const BIRDS = {
  eagle: { dark: '#004C54', mid: '#0d6b74', farDark: '#002a2f', farMid: '#13393c', edge: '#A5ACAF', bodyTop: '#0d6b74', bodyBot: '#00343a', headTop: '#ffffff', headBot: '#c9ced1', beak: '#dfe3e6', tail: ['#f4f5f4', '#ffffff', '#e9ecee'], eye: '#e6b422', talon: '#e6b422', hackle: '#fff', brow: true },
  raven: { dark: '#1a1426', mid: '#2e2148', farDark: '#0e0a16', farMid: '#1c1430', edge: '#7a5cc4', bodyTop: '#2e2148', bodyBot: '#0d0a16', headTop: '#33275a', headBot: '#120d1f', beak: '#16121c', tail: ['#1a1426', '#241A3A', '#1a1426'], eye: '#ffc72c', talon: '#3a3a3a', hackle: '#241A3A', brow: true },
  falcon: { dark: '#141414', mid: '#3a3a3a', farDark: '#0a0a0a', farMid: '#222', edge: '#A71930', bodyTop: '#3a3a3a', bodyBot: '#0c0c0c', headTop: '#4a4a4a', headBot: '#151515', beak: '#c9ced1', tail: ['#222', '#A71930', '#222'], eye: '#ffc72c', talon: '#e6b422', hackle: '#A71930', brow: true },
  cardinal: { dark: '#7a0f22', mid: '#b3203a', farDark: '#5a0a18', farMid: '#7e1428', edge: '#e0485f', bodyTop: '#d0243f', bodyBot: '#8a1426', headTop: '#e02a46', headBot: '#a51a30', beak: '#f5a623', tail: ['#a51a30', '#c41f3a', '#a51a30'], eye: '#111', talon: '#7a7a7a', hackle: '#c41f3a', brow: false, crest: true, mask: true },
  seahawk: { dark: '#002244', mid: '#1d3b5c', farDark: '#00152b', farMid: '#12283f', edge: '#69BE28', bodyTop: '#2a4a6e', bodyBot: '#0b1f36', headTop: '#ffffff', headBot: '#b9c2ca', beak: '#2f3b46', tail: ['#1d3b5c', '#69BE28', '#1d3b5c'], eye: '#69BE28', talon: '#d9b04a', hackle: '#fff', brow: true, stripe: '#002244' },
};

function birdSvg(p = BIRDS.eagle) {
  const id = 'eg' + ++uid;
  const feather = (x, y, ang, len, w, fill, stroke = '#0b1416') =>
    `<path d="M0 ${-w} C${len * 0.6} ${-w} ${len} ${-w * 0.35} ${len} 0 C${len} ${w * 0.35} ${len * 0.6} ${w} 0 ${w} Z" transform="translate(${x} ${y}) rotate(${ang})" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
  const wing = (far) => {
    const dark = far ? p.farDark : p.dark, mid = far ? p.farMid : p.mid, edge = p.edge;
    let s = '';
    for (let i = 0; i < 7; i++) s += feather(84, 40, 196 + i * 7.5, 74 - i * 3, 6.5, i % 2 ? dark : mid);
    for (let i = 0; i < 7; i++) {
      const t = i / 6, x = 88 + t * 56, y = 44 + t * 48;
      s += feather(x, y, 160 - t * 14, 46 - t * 8, 7, i % 2 ? mid : dark);
    }
    s += `<path d="M152 96 C134 70 110 44 82 34 C78 40 80 46 86 50 C108 62 128 80 140 100 Z" fill="${dark}" stroke="#0b1416" stroke-width="1.4"/>`;
    s += `<path d="M150 92 C134 68 110 44 82 34" stroke="${edge}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${far ? 0.6 : 1}"/>`;
    s += `<path d="M138 84 C124 66 108 52 92 44" stroke="${edge}" stroke-width="2" fill="none" opacity=".7"/>`;
    return s;
  };
  return `<svg class="sc-svg" viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bodyTop}"/><stop offset="1" stop-color="${p.bodyBot}"/></linearGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.headTop}"/><stop offset="1" stop-color="${p.headBot}"/></linearGradient></defs>
    <g class="eg-wing far">${wing(true)}</g>
    ${feather(84, 100, 172, 52, 7, p.tail[0], '#3d4447')}${feather(84, 104, 180, 58, 7, p.tail[1], '#3d4447')}${feather(84, 108, 188, 52, 7, p.tail[2], '#3d4447')}
    <path d="M80 104 C96 86 142 80 176 86 C190 90 194 102 186 110 C164 122 116 124 80 112 Z" fill="url(#${id})" stroke="#0b1416" stroke-width="1.6"/>
    <path d="M100 104 C120 96 150 94 172 98" stroke="${p.edge}" stroke-width="1.6" fill="none" opacity=".6"/>
    <path d="M132 112 L127 128 L121 132 M132 112 L131 130 L127 135 M142 112 L140 129 L134 133" stroke="${p.talon}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${p.crest ? `<path d="M182 72 L162 46 L184 60 L176 40 L198 64 Z" fill="${p.headTop}" stroke="#0b1416" stroke-width="1.6" stroke-linejoin="round"/>` : ''}
    <path d="M168 98 C168 78 184 64 202 66 C210 67 214 70 216 74 L214 92 C204 102 184 104 168 98 Z" fill="url(#${id}h)" stroke="#0b1416" stroke-width="1.8"/>
    <path d="M172 94 L160 88 L169 85 L158 79 L171 78" fill="${p.hackle}" stroke="#0b1416" stroke-width="1.2" stroke-linejoin="round"/>
    ${p.stripe ? `<path d="M186 80 L212 78 L214 86 L190 90 Z" fill="${p.stripe}"/>` : ''}
    ${p.mask ? `<path d="M196 72 L216 72 L218 94 L200 96 C196 88 194 80 196 72 Z" fill="#111"/>` : ''}
    <path d="M212 72 C226 70 238 78 237 90 C236 96 232 99 228 98 C230 93 228 89 224 88 L214 92 Z" fill="${p.beak}" stroke="#0b1416" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M214 88 L225 88" stroke="#0b1416" stroke-width="1.4"/>
    <path d="M205 79 L213 81 C212 85 207 86 205 83 Z" fill="${p.eye}" stroke="#0b1416" stroke-width="1"/>
    <circle cx="209" cy="82" r="1.3" fill="#0b1416"/>
    ${p.brow ? '<path d="M193 74 L215 80" stroke="#0b1416" stroke-width="4" stroke-linecap="round"/>' : ''}
    <g class="eg-wing near">${wing(false)}</g>
  </svg>`;
}

function featherSvg(c = '#004C54', e = '#A5ACAF') {
  return `<svg class="sc-svg" viewBox="0 0 40 14"><path d="M2 7 C10 0 28 0 38 7 C28 14 10 14 2 7 Z" fill="${c}" stroke="${e}" stroke-width=".8"/><path d="M2 7 L38 7" stroke="#e8ecee" stroke-width="1"/></svg>`;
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
// A fan in the stands. hat: cheese | cowboy | viking | none. prop (right hand): towel | finger | flag | none.
function fanSvg(jersey, trim, skin, armsUp, hat = 'cheese', prop = 'none', propColor = '#FFB612', paint = null) {
  const arm = (side) => {
    const sx = side === 'l' ? 16 : 44, hx = side === 'l' ? (armsUp ? 4 : 8) : (armsUp ? 56 : 52), hy = armsUp ? 6 : 26;
    let held = '';
    if (side === 'r' && prop === 'towel') held = `<path d="M${hx} ${hy} C${hx + 8} ${hy - 8} ${hx + 16} ${hy - 2} ${hx + 24} ${hy - 8} L${hx + 26} ${hy + 8} C${hx + 18} ${hy + 14} ${hx + 10} ${hy + 8} ${hx + 2} ${hy + 14} Z" fill="${propColor}" stroke="#7a5a00" stroke-width="1"/>`;
    if (side === 'r' && prop === 'finger') held = `<path d="M${hx - 8} ${hy + 4} h16 v-12 h-5 v-18 c0 -4 -6 -4 -6 0 v18 h-5 Z" fill="${propColor}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>`;
    if (side === 'r' && prop === 'flag') held = `<path d="M${hx} ${hy + 6} L${hx} ${hy - 30}" stroke="#ccc" stroke-width="2"/><path d="M${hx} ${hy - 30} L${hx + 24} ${hy - 24} L${hx} ${hy - 16} Z" fill="${propColor}" stroke="#fff" stroke-width="1"/>`;
    return `<g class="fan-arm ${side}" style="transform-origin:${sx}px 58px"><path d="M${sx} 58 L${hx} ${hy}" stroke="${jersey}" stroke-width="9" stroke-linecap="round"/><path d="M${(sx + hx * 2) / 3} ${(58 + hy * 2) / 3} L${hx} ${hy}" stroke="${skin}" stroke-width="7" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="5" fill="${skin}"/>${held}</g>`;
  };
  let h = '';
  if (hat === 'cheese') h = `<path d="M12 34 L48 34 L46 26 L20 8 Z" fill="#FFC72C" stroke="#b37f00" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M12 34 L20 8 L14 12 L8 32 Z" fill="#f0b300" stroke="#b37f00" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="22" cy="22" rx="3" ry="2.4" fill="#d99a00"/><ellipse cx="34" cy="16" rx="2.2" ry="1.8" fill="#d99a00"/><ellipse cx="40" cy="25" rx="2.6" ry="2" fill="#d99a00"/>`;
  if (hat === 'cowboy') h = `<path d="M20 33 C19 18 41 18 40 33 Z" fill="${trim}" stroke="#000" stroke-width="1"/><path d="M20 30 L40 30" stroke="${jersey}" stroke-width="3"/>
    <path d="M6 33 C14 38 46 38 54 33 C48 30 12 30 6 33 Z" fill="${trim}" stroke="#000" stroke-width="1"/>`;
  if (hat === 'viking') h = `<path d="M17 34 C10 30 6 20 10 10 C12 20 16 26 22 30 Z" fill="#f2ead8" stroke="#8a7c60" stroke-width="1"/><path d="M43 34 C50 30 54 20 50 10 C48 20 44 26 38 30 Z" fill="#f2ead8" stroke="#8a7c60" stroke-width="1"/>
    <path d="M18 37 C18 22 42 22 42 37 Z" fill="#9aa3a8" stroke="#4d5559" stroke-width="1.2"/><path d="M30 23 L30 37 M18 35 L42 35" stroke="#4d5559" stroke-width="1.6"/>`;
  const face = paint ? `<path d="M22 44 L28 44 M32 44 L38 44" stroke="${paint}" stroke-width="2.6" stroke-linecap="round"/>` : '';
  return `<svg class="sc-svg" viewBox="0 0 60 130" xmlns="http://www.w3.org/2000/svg" overflow="visible">
    ${arm('l')}${arm('r')}
    <path d="M12 60 Q30 50 48 60 L52 130 L8 130 Z" fill="${jersey}"/>
    <path d="M10 78 L50 78 M10 84 L50 84" stroke="${trim}" stroke-width="3"/>
    <path d="M24 56 L30 64 L36 56" stroke="${trim}" stroke-width="2.4" fill="none"/>
    <circle cx="30" cy="42" r="11" fill="${skin}"/>
    <circle cx="25.5" cy="40" r="2.2" fill="#fff"/><circle cx="34.5" cy="40" r="2.2" fill="#fff"/>
    <circle cx="25.8" cy="40.4" r="1.2" fill="#111"/><circle cx="34.2" cy="40.4" r="1.2" fill="#111"/>
    ${face}
    <path d="M24.5 46.5 Q30 54 35.5 46.5 Z" fill="#5a1a12" stroke="#3a0e08" stroke-width=".6"/>
    <path d="M26 47 L34 47" stroke="#fff" stroke-width="1.2"/>
    ${h}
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

// A generic cheerleader in team colours. look: { top, skirt, trim, pomA, pomB, emblem: star | chevron | shoe, mark }
function cheerSvg(skin, hair, kickRight, look) {
  const pom = (x, y, c) => {
    let s = `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`;
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s += `<path d="M${x} ${y} L${x + Math.cos(a) * 13} ${y + Math.sin(a) * 13}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; }
    return s;
  };
  const arm = (side, ph) => {
    const sx = side === 'l' ? 22 : 38, hx = side === 'l' ? 6 : 54;
    return `<g class="ch-arm" style="transform-origin:${sx}px 40px;--ph:${ph}s"><path d="M${sx} 40 L${hx} 12" stroke="${skin}" stroke-width="5.5" stroke-linecap="round"/>${pom(hx, 10, side === 'l' ? look.pomA : look.pomB)}</g>`;
  };
  const leg = (x, kick) => `<g class="${kick ? 'ch-kick' : ''}" style="transform-origin:${x}px 82px"><path d="M${x} 82 L${x} 124" stroke="${skin}" stroke-width="7.5" stroke-linecap="round"/><path d="M${x - 3.5} 116 L${x + 3.5} 116 L${x + 4} 132 L${x - 4} 132 Z" fill="#fff" stroke="#9aa3a8" stroke-width="1"/></g>`;
  const mark = look.mark || '#fff';
  const emblem = look.emblem === 'star' ? `<path d="${starPath(30, 47, 7)}" fill="${mark}"/>`
    : look.emblem === 'shoe' ? `<path d="M25 41 C25 54 35 54 35 41" stroke="${mark}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
    : `<path d="M23 42 L30 50 L37 42" stroke="${mark}" stroke-width="3.2" fill="none" stroke-linejoin="round"/>`;
  return `<svg class="sc-svg" viewBox="-10 -6 80 140" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 16 C16 18 12 30 16 40 C20 36 22 28 24 22 Z" fill="${hair}"/>
    ${arm('l', rand(0, 0.18).toFixed(2))}${arm('r', rand(0, 0.18).toFixed(2))}
    ${leg(26, !kickRight)}${leg(34, kickRight)}
    <path d="M20 34 L40 34 L38 62 L22 62 Z" fill="${look.top}" stroke="${look.trim}" stroke-width="1.4"/>
    ${emblem}
    <path d="M20 62 L40 62 L47 82 L13 82 Z" fill="${look.skirt}" stroke="#fff" stroke-width="1"/>
    <path d="M22 66 L38 66" stroke="${look.trim}" stroke-width="2.2"/>
    <circle cx="30" cy="22" r="9.5" fill="${skin}"/>
    <path d="M20 20 C20 10 40 8 40 20 C36 15 26 15 20 20 Z" fill="${hair}"/>
    <path d="M26.5 22 l1 0 M33 22 l1 0" stroke="#111" stroke-width="2" stroke-linecap="round"/>
    <path d="M26 26 Q30 30 34 26" stroke="#8a2a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function confettiSvg(c) {
  return `<svg class="sc-svg" viewBox="0 0 20 30"><rect x="3" y="2" width="14" height="26" rx="2" fill="${c}" stroke="#fff" stroke-width="1.4"/></svg>`;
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

function bird(fx, m, kind = 'eagle') {
  const p = BIRDS[kind];
  const layer = el(fx, 'scene-layer');
  for (let i = 0; i < 10; i++) {
    later(i * 110, () => {
      const w = el(layer, 'eg-wind');
      w.style.cssText = `left:${rand(-10, 60)}vw;top:${rand(12, 70)}vh;width:${rand(14, 26)}vw`;
    });
  }
  el(layer, 'eg-fly', birdSvg(p));
  for (let i = 0; i < 9; i++) {
    later(450 + i * 120, () => {
      const f = el(layer, 'feather', featherSvg(p.mid, p.edge));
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

// Fans in the stands. o: { colors: [jersey, trim] pairs, hat, prop, propColor, paint, throwCheese, confetti }
function fansInStands(fx, m, o = {}) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'stands');
  const pairs = o.colors || [[m.accent, m.secondary], [m.secondary, m.accent]];
  const row = (cls, n, w, delay) => {
    const r = el(layer, 'crowd ' + cls);
    r.style.setProperty('--delay', delay + 's');
    for (let i = 0; i < n; i++) {
      const [jersey, trim] = pairs[i % pairs.length];
      const prop = o.prop && Math.random() > 0.3 ? o.prop : 'none';
      const f = el(r, 'fan', fanSvg(jersey, trim, pick(SKIN), prop !== 'none' || Math.random() > 0.35, o.hat || 'none', prop, o.propColor, o.paint));
      f.style.cssText = `--w:${w};--t:${rand(0.22, 0.32).toFixed(2)}s;--ph:${-rand(0, 0.3).toFixed(2)}s`;
    }
  };
  row('back', 11, 'max(8vw,7vh)', 0.15);
  row('front', 9, 'max(11vw,9vh)', 0.0);
  for (let i = 0; i < 16; i++) {
    later(350 + i * 70, () => {
      const c = el(layer, 'cheese', o.throwCheese ? cheeseSvg() : confettiSvg(pick([m.accent, m.secondary, '#fff'])));
      if (!o.throwCheese) c.style.width = 'max(1.6vw,1.2vh)';
      c.style.cssText += `;left:${rand(5, 90)}vw;top:72vh;--dx:${rand(-12, 12)}vw;--dy:${rand(30, 55)}vh;--r:${rand(-540, 540)}deg;z-index:3`;
    });
  }
}

function cheerSquad(fx, m, look) {
  const layer = el(fx, 'scene-layer');
  [['-35deg', '25deg', 10], ['35deg', '-25deg', 70]].forEach(([a0, a1, x]) => {
    const b = el(layer, 'beam');
    b.style.cssText = `left:calc(${x}vw - 15vw);--a0:${a0};--a1:${a1}`;
  });
  const sq = el(layer, 'squad');
  const hairs = ['#2b1a10', '#d9a441', '#5a2e14', '#111', '#a3612c', '#e8c27a'];
  for (let i = 0; i < 6; i++) {
    const c = el(sq, 'cheer', cheerSvg(pick(SKIN), pick(hairs), i % 2 === 0, look));
    // high kicks roll down the line
    c.querySelectorAll('.ch-kick').forEach((g) => { g.style.setProperty('--k', (0.45 + i * 0.12).toFixed(2) + 's'); g.style.setProperty('--kd', i % 2 === 0 ? '-95deg' : '95deg'); });
  }
  const colors = [look.pomA, look.pomB, look.top, '#ffffff'];
  for (let i = 0; i < 22; i++) {
    later(200 + i * 70, () => {
      const s = el(layer, 'star-fall', look.emblem === 'star' ? starSvg(pick(colors)) : confettiSvg(pick(colors)));
      if (look.emblem !== 'star') s.style.width = 'max(1.6vw,1.2vh)';
      s.style.cssText += `;left:${rand(2, 95)}vw;top:0;--r:${rand(-400, 400)}deg;z-index:3`;
    });
  }
}

// ---------- more artwork: running animals, big cats, bolts, jet, pirate ship ----------

// A running leg: swings from its hip (the bf-leg animation). paw: rounded foot instead of a hoof.
function runLeg(x, hipY, len, w, cls, fill, stroke, foot = '#0b0b12', paw = false) {
  const end = hipY + len;
  const f = paw ? `<ellipse cx="${x + w / 2 + 2}" cy="${end}" rx="${w / 2 + 3}" ry="4.5" fill="${foot}"/>` : `<path d="M${x} ${end - 4} L${x + w} ${end - 4} L${x + w + 1} ${end + 3} L${x - 1} ${end + 3} Z" fill="${foot}"/>`;
  return `<g class="bf-leg ${cls}" style="transform-origin:${x + w / 2}px ${hipY + 4}px">
    <path d="M${x} ${hipY} L${x + w} ${hipY} L${x + w - 1} ${hipY + len * 0.45} L${x + w} ${end - 2} L${x + 1} ${end - 2} L${x + 1} ${hipY + len * 0.45} Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>${f}</g>`;
}

// Rams: navy woolly ram with a gold curled horn.
function ramSvg(near) {
  const body = near ? '#0a3f9c' : '#072a6a', wool = near ? '#2a5fc0' : '#163f86', st = '#fff';
  let bumps = '';
  for (let i = 0; i < 9; i++) bumps += `<circle cx="${50 + i * 14}" cy="${48 + (i % 2) * 3}" r="11" fill="${wool}" stroke="${st}" stroke-width="2"/>`;
  return `<svg class="sc-svg" viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg">
    ${runLeg(62, 92, 44, 10, 'a', '#05204f', st)}${runLeg(150, 92, 44, 10, 'b', '#05204f', st)}
    <path d="M40 70 C30 66 26 58 30 52" stroke="${body}" stroke-width="6" stroke-linecap="round" fill="none"/>
    ${bumps}
    <ellipse cx="110" cy="74" rx="74" ry="30" fill="${body}" stroke="${st}" stroke-width="3"/>
    <path d="M60 64 C80 58 120 58 160 64" stroke="${wool}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M172 62 C184 50 206 54 214 68 C220 80 212 94 200 96 C188 96 178 86 174 76 Z" fill="${body}" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M184 60 C176 38 204 28 216 44 C226 58 214 74 198 70 C186 66 190 52 200 54" stroke="#FFA300" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M184 60 C176 38 204 28 216 44 C226 58 214 74 198 70" stroke="#ffd36b" stroke-width="2.4" fill="none" stroke-dasharray="4 5"/>
    <circle cx="203" cy="80" r="2.8" fill="#fff"/><circle cx="203.6" cy="80" r="1.4" fill="#000"/>
    <ellipse cx="214" cy="91" rx="2" ry="1.4" fill="#000"/>
    ${runLeg(80, 94, 44, 10, 'b', '#0a3f9c', st)}${runLeg(136, 94, 44, 10, 'a', '#0a3f9c', st)}
  </svg>`;
}

// Broncos: orange horse with a navy mane and tail.
function horseSvg(body = '#FB4F14', mane = '#002244') {
  const st = '#fff';
  return `<svg class="sc-svg" viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg">
    ${runLeg(66, 88, 52, 10, 'a', '#c23a0c', st)}${runLeg(150, 86, 52, 10, 'b', '#c23a0c', st)}
    <path d="M52 64 C30 58 16 72 6 94 C22 86 34 82 46 80 Z" fill="${mane}" stroke="${st}" stroke-width="2"/>
    <path d="M50 70 C50 56 62 50 80 50 L150 50 C162 50 170 44 176 34 C182 22 190 14 200 12 C208 12 214 16 222 26 L232 40 C236 46 232 52 226 50 L212 46 C206 50 200 56 196 64 C190 76 180 84 170 88 L150 96 C120 100 90 100 70 96 C56 92 50 82 50 70 Z" fill="${body}" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M176 30 C170 40 164 48 150 52 L160 40 L148 44 L162 30 L154 32 L170 18 C176 14 184 10 194 12 Z" fill="${mane}" stroke="${st}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M198 14 L201 1 L208 13 Z" fill="${body}" stroke="${st}" stroke-width="2"/>
    <path d="M70 60 C100 54 130 54 160 58" stroke="#ff8a50" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>
    <circle cx="210" cy="26" r="3" fill="#fff"/><circle cx="211" cy="26" r="1.6" fill="#000"/>
    <circle cx="228" cy="43" r="1.6" fill="#000"/>
    ${runLeg(82, 90, 52, 10, 'b', body, st)}${runLeg(164, 86, 52, 10, 'a', body, st)}
  </svg>`;
}

// Lions: Honolulu-blue lion with a silver outline and a spiky mane.
function lionSvg(body = '#0076B6', mane = '#004f7c', st = '#B0B7BC') {
  let spikes = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, b = a + Math.PI / 16, c = a + Math.PI / 8;
    spikes += `${i ? 'L' : 'M'}${(190 + Math.cos(a) * 26).toFixed(1)} ${(66 + Math.sin(a) * 26).toFixed(1)} L${(190 + Math.cos(b) * 40).toFixed(1)} ${(66 + Math.sin(b) * 40).toFixed(1)} L${(190 + Math.cos(c) * 26).toFixed(1)} ${(66 + Math.sin(c) * 26).toFixed(1)} `;
  }
  return `<svg class="sc-svg" viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg">
    ${runLeg(64, 92, 44, 12, 'a', '#004f7c', st, '#0b0b12', true)}${runLeg(150, 90, 44, 12, 'b', '#004f7c', st, '#0b0b12', true)}
    <path d="M46 70 C26 66 14 76 10 92" stroke="${body}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="10" cy="95" rx="6" ry="8" fill="${mane}" stroke="${st}" stroke-width="1.5"/>
    <path d="M44 74 C42 60 56 54 78 56 L150 54 C160 54 168 58 172 64 L174 96 C150 102 100 102 72 98 C54 96 44 88 44 74 Z" fill="${body}" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>
    <path d="${spikes}Z" fill="${mane}" stroke="${st}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="198" cy="68" r="19" fill="${body}" stroke="${st}" stroke-width="2.4"/>
    <circle cx="190" cy="50" r="6" fill="${body}" stroke="${st}" stroke-width="2"/>
    <ellipse cx="212" cy="77" rx="10" ry="8" fill="#5aaee0" stroke="${st}" stroke-width="1.6"/>
    <path d="M214 70 L222 72 L218 77 Z" fill="#0b0b12"/>
    <path d="M206 82 Q212 88 220 82" stroke="#0b0b12" stroke-width="1.8" fill="none"/>
    <path d="M198 62 L210 63" stroke="#0b0b12" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="205" cy="66" r="2.6" fill="#ffd200"/><circle cx="205.5" cy="66" r="1.2" fill="#000"/>
    ${runLeg(80, 94, 44, 12, 'b', body, st, '#0b0b12', true)}${runLeg(136, 94, 44, 12, 'a', body, st, '#0b0b12', true)}
  </svg>`;
}

// Bears: big navy bear with an orange outline.
function bearSvg(body = '#0B162A', st = '#C83803') {
  return `<svg class="sc-svg" viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg">
    ${runLeg(64, 96, 38, 20, 'a', '#060d19', st, '#000', true)}${runLeg(152, 96, 38, 20, 'b', '#060d19', st, '#000', true)}
    <path d="M40 80 C36 58 56 44 86 46 C110 38 140 36 160 46 C174 52 184 60 190 70 C200 66 214 68 222 76 C230 84 228 94 220 98 C212 102 200 100 192 96 C186 104 176 108 166 108 L90 108 C60 106 42 98 40 80 Z" fill="${body}" stroke="${st}" stroke-width="3.4" stroke-linejoin="round"/>
    <circle cx="198" cy="66" r="7" fill="${body}" stroke="${st}" stroke-width="2.6"/>
    <path d="M110 50 C130 44 150 46 164 54" stroke="#2a3a5a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M212 84 C218 82 226 86 226 92 C222 96 214 96 210 92 Z" fill="#3a2a22"/>
    <ellipse cx="225" cy="88" rx="3" ry="2.4" fill="#000"/>
    <circle cx="206" cy="78" r="2.8" fill="#fff"/><circle cx="206.6" cy="78" r="1.4" fill="#000"/>
    <path d="M200 74 L211 76" stroke="${st}" stroke-width="2.4" stroke-linecap="round"/>
    ${runLeg(84, 98, 38, 20, 'b', body, st, '#000', true)}${runLeg(170, 98, 38, 20, 'a', body, st, '#000', true)}
  </svg>`;
}

// Panthers / Jaguars: a sleek big cat side view. spots: jaguar rosettes.
function catSvg(body, st, eye, spots = false, legCls = ['a', 'b']) {
  let ros = '';
  if (spots) for (let i = 0; i < 22; i++) {
    const x = 70 + (i % 8) * 14 + (Math.floor(i / 8) % 2) * 7, y = 62 + Math.floor(i / 8) * 9;
    ros += `<circle cx="${x}" cy="${y}" r="3.4" fill="none" stroke="#2a1a0a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="1" fill="#2a1a0a"/>`;
  }
  const dark = spots ? '#b3781a' : '#050505';
  return `<svg class="sc-svg" viewBox="0 0 250 130" xmlns="http://www.w3.org/2000/svg">
    ${runLeg(62, 82, 40, 10, legCls[0], dark, st, '#000', true)}${runLeg(156, 78, 42, 10, legCls[1], dark, st, '#000', true)}
    <path d="M42 66 C20 60 8 42 16 22" stroke="${body}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M42 66 C20 60 8 42 16 22" stroke="${st}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M40 70 C40 58 56 52 80 54 L160 52 C176 50 188 46 198 44 C206 40 216 40 224 46 C232 50 238 56 236 62 L226 66 C222 70 214 72 206 70 C196 74 184 80 170 84 C140 92 100 94 70 90 C52 88 40 82 40 70 Z" fill="${body}" stroke="${st}" stroke-width="2.8" stroke-linejoin="round"/>
    ${ros}
    <path d="M208 43 L212 31 L220 43 Z" fill="${body}" stroke="${st}" stroke-width="2"/>
    <path d="M214 50 L226 51 C225 55 219 56 215 53 Z" fill="${eye}"/><circle cx="221" cy="52" r="1.2" fill="#000"/>
    <path d="M226 64 C230 66 234 66 236 62" stroke="${st}" stroke-width="1.4" fill="none"/>
    ${runLeg(76, 84, 40, 10, legCls[1], body, st, '#000', true)}${runLeg(170, 78, 42, 10, legCls[0], body, st, '#000', true)}
  </svg>`;
}

// Bengals: a tiger face that pops up and roars.
function tigerFaceSvg() {
  const stripe = (d) => `<path d="${d}" fill="#111"/>`;
  return `<svg class="sc-svg" viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
    <circle cx="44" cy="46" r="24" fill="#FB4F14" stroke="#111" stroke-width="3"/><circle cx="44" cy="46" r="12" fill="#ffd2b8"/>
    <circle cx="156" cy="46" r="24" fill="#FB4F14" stroke="#111" stroke-width="3"/><circle cx="156" cy="46" r="12" fill="#ffd2b8"/>
    <ellipse cx="100" cy="104" rx="80" ry="74" fill="#FB4F14" stroke="#111" stroke-width="3.4"/>
    ${stripe('M100 32 L92 60 L100 54 L108 60 Z')}${stripe('M74 38 L80 62 L86 44 Z')}${stripe('M126 38 L120 62 L114 44 Z')}
    ${stripe('M22 96 L56 104 L24 112 Z')}${stripe('M26 124 L58 120 L32 136 Z')}${stripe('M178 96 L144 104 L176 112 Z')}${stripe('M174 124 L142 120 L168 136 Z')}
    <ellipse cx="72" cy="140" rx="34" ry="26" fill="#fff"/><ellipse cx="128" cy="140" rx="34" ry="26" fill="#fff"/>
    <path d="M52 84 C60 72 78 72 86 84 C78 92 60 92 52 84 Z" fill="#c7e64a" stroke="#111" stroke-width="2.4"/>
    <path d="M148 84 C140 72 122 72 114 84 C122 92 140 92 148 84 Z" fill="#c7e64a" stroke="#111" stroke-width="2.4"/>
    <ellipse cx="69" cy="83" rx="2.6" ry="7" fill="#111"/><ellipse cx="131" cy="83" rx="2.6" ry="7" fill="#111"/>
    <path d="M48 76 L84 70 M152 76 L116 70" stroke="#111" stroke-width="4" stroke-linecap="round"/>
    <path d="M88 108 L112 108 L100 122 Z" fill="#e88a9a" stroke="#111" stroke-width="2"/>
    <g class="tg-jaw"><path d="M70 132 C80 170 120 170 130 132 C118 138 82 138 70 132 Z" fill="#5a0e12" stroke="#111" stroke-width="2.4"/>
    <path d="M76 134 L82 152 L88 136 Z M124 134 L118 152 L112 136 Z" fill="#fff" stroke="#999" stroke-width=".8"/></g>
    <circle cx="66" cy="128" r="1.6" fill="#111"/><circle cx="58" cy="134" r="1.6" fill="#111"/><circle cx="134" cy="128" r="1.6" fill="#111"/><circle cx="142" cy="134" r="1.6" fill="#111"/>
  </svg>`;
}

function boltSvg(c) {
  return `<svg class="sc-svg" viewBox="0 0 60 120" preserveAspectRatio="none"><path d="M36 0 L8 64 L28 64 L14 120 L54 44 L32 44 L46 0 Z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`;
}

// Jets: a green and white jet.
function jetSvg(green = '#125740') {
  return `<svg class="sc-svg" viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M120 46 L84 6 L108 6 L160 44 Z" fill="#0b3a2b" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <path d="M34 46 L16 10 L34 10 L58 44 Z" fill="${green}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <path d="M10 48 C40 40 160 38 220 42 C242 44 256 48 258 52 C256 56 242 60 220 62 C160 66 40 64 10 56 Z" fill="#f4f6f5" stroke="${green}" stroke-width="2.4"/>
    <path d="M30 52 L230 50" stroke="${green}" stroke-width="5"/>
    <path d="M200 44 C210 38 228 40 238 47 C228 50 210 50 200 48 Z" fill="#1d3557" stroke="#0b1d33" stroke-width="1.4"/>
    <path d="M118 56 L80 96 L106 96 L160 58 Z" fill="${green}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="8" cy="52" rx="10" ry="5" fill="#ffb347"/><ellipse cx="4" cy="52" rx="6" ry="3" fill="#fff6c4"/>
  </svg>`;
}

// Buccaneers: a pirate ship with red sails, a skull-and-crossbones flag and a crew.
function shipSvg(red = '#D50A0A') {
  const sail = (x, top, w, h) => `<path d="M${x - w / 2} ${top} C${x} ${top + 6} ${x} ${top + 6} ${x + w / 2} ${top} L${x + w / 2 + 6} ${top + h} C${x} ${top + h + 12} ${x} ${top + h + 12} ${x - w / 2 - 6} ${top + h} Z" fill="${red}" stroke="#fff" stroke-width="2.4"/><path d="M${x - w / 2 - 3} ${top + h / 2} C${x} ${top + h / 2 + 8} ${x} ${top + h / 2 + 8} ${x + w / 2 + 3} ${top + h / 2}" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/>`;
  const pirate = (x) => `<circle cx="${x}" cy="134" r="7" fill="#e0ac85"/><path d="M${x - 8} 131 C${x - 6} 122 ${x + 6} 122 ${x + 8} 131 Z" fill="${red}"/><path d="M${x + 7} 136 L${x + 20} 116" stroke="#d9dde0" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<svg class="sc-svg" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 150 L100 18 M160 150 L160 8 M210 150 L210 40" stroke="#4a2e14" stroke-width="5"/>
    ${sail(100, 28, 56, 46)}${sail(100, 84, 64, 46)}${sail(160, 20, 64, 52)}${sail(160, 82, 72, 52)}${sail(210, 50, 40, 40)}
    <path d="M160 8 L196 14 L160 24 Z" fill="#111" stroke="#fff" stroke-width="1.4"/>
    <circle cx="174" cy="15" r="3.6" fill="#fff"/><path d="M168 21 L180 11 M168 11 L180 21" stroke="#fff" stroke-width="1.6"/>
    ${pirate(70)}${pirate(132)}${pirate(188)}
    <path d="M14 142 L246 142 L250 150 L232 198 L36 198 L10 150 Z" fill="#5a3a1e" stroke="#2a1a0a" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M16 156 L244 156" stroke="${red}" stroke-width="6"/>
    <path d="M26 180 L236 180" stroke="#3a240f" stroke-width="2"/>
    <circle cx="70" cy="170" r="5" fill="#111"/><circle cx="110" cy="170" r="5" fill="#111"/><circle cx="150" cy="170" r="5" fill="#111"/><circle cx="190" cy="170" r="5" fill="#111"/>
  </svg>`;
}

// ---------- more scenes ----------

function runners(fx, m, art, herd, shake = true) {
  if (shake) fx.classList.add('scene-shake');
  const layer = el(fx, 'scene-layer');
  herd.forEach(([s, top, delay, d, near], i) => {
    const b = el(layer, 'bf-run', `<div class="bf-bob">${art(near)}</div>`);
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

function clawMarks(layer, color, at = 900) {
  later(at, () => {
    for (let i = 0; i < 3; i++) {
      const c = el(layer, 'claw');
      c.style.cssText = `left:${30 + i * 9}vw;top:${22 + i * 2}vh;--c:${color};animation-delay:${i * 60}ms`;
    }
  });
}

function catPounce(fx, m, look) {
  const layer = el(fx, 'scene-layer');
  const x = el(layer, 'pc-x', `<div class="pc-y"><div class="pc-r">${catSvg(look.body, look.stroke, look.eye, look.spots)}</div></div>`);
  x.classList.add('leap');
  clawMarks(layer, m.accent, 950);
  later(950, () => fx.classList.add('scene-shake'));
}

function catProwl(fx, m, look) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'pr-shade');
  const w = el(layer, 'pr-walk', `<div class="pr-bob">${catSvg(look.body, look.stroke, look.eye, look.spots)}</div>`);
  w.style.setProperty('--glow', m.accent);
  clawMarks(layer, m.accent, 1700);
}

function tigerPop(fx, m) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'tg-pop', tigerFaceSvg());
  later(700, () => fx.classList.add('scene-shake'));
  clawMarks(layer, '#111', 800);
}

function lightning(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'storm');
  const strikes = [[18, 250], [62, 520], [40, 820], [80, 1050], [28, 1300], [55, 1550], [70, 1850]];
  strikes.forEach(([x, t], i) => {
    later(t, () => {
      const b = el(layer, 'bolt-fall', boltSvg(i % 2 ? m.accent : m.secondary));
      b.style.cssText = `left:${x}vw;--c:${m.accent}`;
      const f = el(layer, 'bolt-flash');
      f.style.setProperty('--c', i % 2 ? '#ffffff' : m.accent);
      later(160, () => {
        for (let k = 0; k < 8; k++) {
          const s = el(layer, 'spark');
          const a = Math.PI + (Math.PI * k) / 7, d = rand(6, 16);
          s.style.cssText = `left:${x + 3}vw;top:86vh;--c:${pick([m.secondary, '#fff', m.accent])};--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin`;
        }
      });
      if (i % 2 === 0) fx.classList.toggle('scene-shake');
    });
  });
}

function jetFlyby(fx, m) {
  const layer = el(fx, 'scene-layer');
  const j = el(layer, 'jet-fly', `<div class="jet-trail"></div>${jetSvg(m.accent)}`);
  j.style.setProperty('--c', m.accent);
  later(800, () => { burst(layer, '#ffffff'); fx.classList.add('scene-shake'); });
}

function pirateShip(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  const water = el(layer, 'water');
  water.style.zIndex = 5;
  el(water, 'wave back', waveSvg('#1c6ea4', '#0a2a44'));
  el(water, 'wave', waveSvg('#2b86c2', '#0a3a5c'));
  const ship = el(layer, 'ship-sail', `<div class="ship-rock">${shipSvg(m.accent)}</div>`);
  ship.style.zIndex = 4;
  [900, 1500].forEach((t) => later(t, () => {
    const r = ship.getBoundingClientRect();
    const sx = ((r.left + r.width * 0.55) / innerWidth) * 100, sy = ((r.top + r.height * 0.76) / innerHeight) * 100;
    for (let i = 0; i < 6; i++) {
      const p = el(layer, 'smoke');
      p.style.cssText = `left:${sx + rand(-2, 2)}vw;top:${sy + rand(-2, 2)}vh;z-index:6`;
    }
    const ball = el(layer, 'cannonball');
    ball.style.cssText = `left:${sx}vw;top:${sy}vh;z-index:6`;
    fx.classList.add('scene-shake');
    sfx && sfx.boom(0, 0.22);
  }));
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
  gallop(s) {
    for (let i = 0; i < 12; i++) { const t = i * 0.16; s.tone(120, 0.06, 'sine', 0.12, t, 70); s.tone(110, 0.06, 'sine', 0.1, t + 0.05, 60); }
    s.tone(700, 0.4, 'sawtooth', 0.04, 0.5, 950); // whinny
  },
  eagle(s) {
    s.whoosh(0, 0.14);
    s.tone(2300, 0.5, 'sawtooth', 0.05, 0.35, 1500);
    s.tone(2600, 0.45, 'square', 0.025, 0.37, 1700);
    s.tone(2100, 0.35, 'sawtooth', 0.04, 0.9, 1400);
    s.whoosh(0.95, 0.1);
  },
  caw(s) { s.whoosh(0, 0.12); for (let i = 0; i < 3; i++) s.tone(520, 0.22, 'sawtooth', 0.07, 0.35 + i * 0.3, 380); },
  chirp(s) { s.whoosh(0, 0.1); for (let i = 0; i < 6; i++) s.tone(2600, 0.08, 'sine', 0.06, 0.3 + i * 0.12, 3600); },
  roar(s) { s.noise(0.9, 0.16, 0.6, 420); s.tone(90, 0.9, 'sawtooth', 0.1, 0.6, 60); s.tone(140, 0.7, 'sawtooth', 0.06, 0.65, 80); },
  growl(s) { s.noise(1.4, 0.07, 0.1, 300); s.tone(70, 1.4, 'sawtooth', 0.06, 0.1, 55); s.noise(0.5, 0.12, 1.7, 500); },
  dolphins(s) {
    for (let i = 0; i < 5; i++) s.tone(1800 + i * 120, 0.03, 'square', 0.03, 0.9 + i * 0.05, 2400);
  },
  arrow(s) {
    s.whoosh(0.1, 0.18);
    s.boom(0.7, 0.2);
    for (let i = 0; i < 5; i++) s.tone(190 - i * 12, 0.1, 'triangle', 0.06 - i * 0.01, 0.74 + i * 0.1, 140);
  },
  crowd(s) { cheer(s); },
  cheer(s) {
    cheer(s);
    for (let i = 0; i < 8; i++) s.noise(0.06, 0.05, 0.3 + i * 0.18, 6000);
  },
  thunder(s) { [0.25, 0.52, 0.82, 1.05, 1.3, 1.55, 1.85].forEach((t, i) => { s.noise(0.18, 0.12, t, 5000); if (i % 2 === 0) s.boom(t + 0.05, 0.22); }); },
  jet(s) { s.noise(1.6, 0.1, 0, 900); s.tone(180, 1.6, 'sawtooth', 0.05, 0, 520); s.boom(0.8, 0.26); },
  ship(s) { s.noise(2.6, 0.05, 0, 600); for (let i = 0; i < 4; i++) s.tone(300 + i * 40, 0.2, 'triangle', 0.04, 0.3 + i * 0.25, 260); },
};

// Cheer squads and crowds, per team (colours follow the team).
const CHEER = {
  DAL: { top: '#041E42', skirt: '#c4cbd1', trim: '#003594', pomA: '#c4cbd1', pomB: '#003594', emblem: 'star' },
  CLE: { top: '#311D00', skirt: '#FF3C00', trim: '#FF3C00', pomA: '#FF3C00', pomB: '#ffffff', emblem: 'chevron' },
  IND: { top: '#002C5F', skirt: '#ffffff', trim: '#A2AAAD', pomA: '#ffffff', pomB: '#002C5F', emblem: 'shoe' },
  NE: { top: '#002244', skirt: '#C8102E', trim: '#B0B7BC', pomA: '#C8102E', pomB: '#B0B7BC', emblem: 'star' },
  NO: { top: '#101820', skirt: '#D3BC8D', trim: '#D3BC8D', pomA: '#D3BC8D', pomB: '#ffffff', emblem: 'chevron', mark: '#D3BC8D' },
  SF: { top: '#AA0000', skirt: '#B3995D', trim: '#B3995D', pomA: '#B3995D', pomB: '#AA0000', emblem: 'chevron', mark: '#B3995D' },
  TEN: { top: '#0C2340', skirt: '#4B92DB', trim: '#C8102E', pomA: '#4B92DB', pomB: '#C8102E', emblem: 'chevron' },
};
const FANS = {
  GB: { hat: 'cheese', throwCheese: true },
  HOU: { colors: [['#03202F', '#A71930'], ['#A71930', '#ffffff']], hat: 'cowboy' },
  LV: { colors: [['#000000', '#A5ACAF'], ['#A5ACAF', '#000000']], prop: 'flag', propColor: '#000000', paint: '#111' },
  MIN: { colors: [['#4F2683', '#FFC62F'], ['#FFC62F', '#4F2683']], hat: 'viking' },
  NYG: { colors: [['#0B2265', '#A71930'], ['#A71930', '#ffffff']], prop: 'finger', propColor: '#0B2265' },
  PIT: { colors: [['#101820', '#FFB612'], ['#FFB612', '#101820']], prop: 'towel', propColor: '#FFB612' },
  WAS: { colors: [['#5A1414', '#FFB612'], ['#FFB612', '#5A1414']], prop: 'finger', propColor: '#FFB612' },
};
// ---------- realistic style (test: Bills, Lions, Ravens) ----------
// Natural animals with shading, fur or feathers, jointed legs and real gaits, lit with a glow in the team's colours.

const CSS_REAL = `
.rr-run{position:absolute;left:0;width:calc(var(--s) * max(30vw,19vh));transform:translateX(-50vw);animation:rr-run var(--d) linear var(--delay) forwards}
.rr-run.far{filter:blur(.18vmin) brightness(.8) saturate(.85)}
@keyframes rr-run{from{transform:translateX(-50vw)}to{transform:translateX(135vw)}}
.rr-body{transform-box:view-box;animation:rr-bob var(--g) linear infinite;animation-delay:var(--phase)}
@keyframes rr-bob{0%{transform:translateY(0) rotate(0)}20%{transform:translateY(-5px) rotate(-1.6deg)}45%{transform:translateY(-9px) rotate(.4deg)}70%{transform:translateY(-2px) rotate(2deg)}100%{transform:translateY(0) rotate(0)}}
.rr-spine{transform-box:view-box;animation:rr-flex var(--g) linear infinite;animation-delay:var(--phase)}
@keyframes rr-flex{0%,100%{transform:scaleX(1)}30%{transform:scaleX(.95)}70%{transform:scaleX(1.05)}}
.rr-shadow{transform-box:view-box;animation:rr-shd var(--g) linear infinite;animation-delay:var(--phase)}
@keyframes rr-shd{0%,100%{transform:scaleX(1);opacity:.55}45%{transform:scaleX(.86);opacity:.38}}
.rl{transform-box:view-box;animation:var(--k) var(--g) linear infinite;animation-delay:calc(var(--phase) + var(--g) * var(--o))}
@keyframes rl-fu{0%{transform:rotate(-34deg)}40%{transform:rotate(14deg)}58%{transform:rotate(30deg)}80%{transform:rotate(4deg)}100%{transform:rotate(-34deg)}}
@keyframes rl-fl{0%{transform:rotate(-6deg)}40%{transform:rotate(0)}58%{transform:rotate(30deg)}78%{transform:rotate(95deg)}92%{transform:rotate(20deg)}100%{transform:rotate(-6deg)}}
@keyframes rl-hu{0%{transform:rotate(-30deg)}42%{transform:rotate(16deg)}60%{transform:rotate(34deg)}82%{transform:rotate(-4deg)}100%{transform:rotate(-30deg)}}
@keyframes rl-hl{0%{transform:rotate(14deg)}42%{transform:rotate(-4deg)}60%{transform:rotate(-14deg)}80%{transform:rotate(-58deg)}100%{transform:rotate(14deg)}}
@keyframes rl-tail{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(14deg)}}
.tg-spring{position:absolute;left:50%;bottom:0;width:min(60vw,74vh);transform:translate(-50%,100%) rotate(-24deg);animation:tg-spring 2.6s cubic-bezier(.3,.7,.4,1) .05s forwards;filter:drop-shadow(0 0 1.6vmin rgba(251,79,20,.85))}
@keyframes tg-spring{0%{transform:translate(-50%,100%) rotate(-24deg)}25%{transform:translate(-50%,-18vh) rotate(-14deg) scale(1.05)}45%{transform:translate(-50%,-14vh) rotate(-10deg) scale(1.12)}75%{transform:translate(-50%,-16vh) rotate(-8deg) scale(1.1)}100%{transform:translate(-50%,110%) rotate(10deg)}}
.tg-spring .rl{animation:none}
.bd-run{position:absolute;left:0;top:52vh;z-index:3;width:max(34vw,22vh);transform:translateX(-40vw);animation:bd-run 2.6s cubic-bezier(.3,0,.6,1) .05s forwards;filter:drop-shadow(0 0 1vmin rgba(255,60,0,.85))}
@keyframes bd-run{0%{transform:translateX(-40vw)}40%{transform:translateX(30vw)}48%{transform:translateX(33vw) rotate(-3deg)}62%{transform:translateX(33vw) rotate(0)}100%{transform:translate(20vw,-10vh) scale(3.6);opacity:0}}
.colt .pc-x,.pc-x.colt{animation-duration:2.2s}
.pc-x.colt .pc-y,.pc-x.colt .pc-r{animation-duration:2.2s}
.lasso{transform-box:view-box;animation:lasso .5s linear infinite}
@keyframes lasso{0%{transform:rotate(0) scaleX(1)}50%{transform:rotate(8deg) scaleX(.8)}100%{transform:rotate(0) scaleX(1)}}
.leap .rl{animation:none}
.rr-tail{transform-box:view-box;animation:rl-tail var(--g) ease-in-out infinite;animation-delay:var(--phase)}
.dust2{position:absolute;border-radius:50%;background:radial-gradient(circle at 45% 55%,rgba(196,166,122,.8) 0%,rgba(150,122,88,.5) 40%,rgba(120,96,70,0) 70%);filter:blur(.4vmin);animation:dust2 1.6s ease-out forwards}
@keyframes dust2{0%{transform:scale(.25);opacity:.9}100%{transform:translate(-9vw,-7vh) scale(2.2);opacity:0}}
.clod{position:absolute;width:.8vmin;height:.6vmin;border-radius:40%;background:#5b4630;animation:clod .6s cubic-bezier(.3,.6,.6,1) forwards}
@keyframes clod{0%{transform:translate(0,0)}60%{transform:translate(calc(var(--dx) * .6),-4vh)}100%{transform:translate(var(--dx),1vh);opacity:0}}
.rv-fly{position:absolute;left:0;top:6vh;width:max(46vw,30vh);transform:translate(-60vw,-10vh) rotate(18deg) scale(.5);animation:rv-fly 2.4s cubic-bezier(.4,.05,.5,1) .05s forwards;filter:drop-shadow(0 0 1.1vmin rgba(150,110,255,.65)) drop-shadow(0 2.4vmin 1.6vmin rgba(0,0,0,.55))}
@keyframes rv-fly{0%{transform:translate(-60vw,-10vh) rotate(18deg) scale(.5)}35%{transform:translate(14vw,20vh) rotate(4deg) scale(1)}58%{transform:translate(38vw,24vh) rotate(-3deg) scale(1.12)}100%{transform:translate(122vw,-30vh) rotate(-18deg) scale(.68)}}
.rv-arm{transform-box:view-box;animation:rv-arm .46s cubic-bezier(.45,0,.55,1) infinite}
.rv-hand{transform-box:view-box;animation:rv-hand .46s cubic-bezier(.45,0,.55,1) infinite}
.rv-arm.far,.rv-hand.far{animation-delay:.03s}
@keyframes rv-arm{0%,100%{transform:rotate(-20deg) scaleY(1)}50%{transform:rotate(6deg) scaleY(-.55)}}
@keyframes rv-hand{0%,100%{transform:rotate(-8deg)}25%{transform:rotate(14deg)}50%{transform:rotate(22deg)}80%{transform:rotate(-18deg)}}
.rv-wind{position:absolute;height:.35vmin;border-radius:99px;background:linear-gradient(90deg,transparent,rgba(200,190,255,.8),transparent);animation:eg-wind .7s ease-out forwards}
`;

// Short fur or feather strokes scattered inside ellipses and clipped to the body outline.
function furStrokes(areas) {
  let s = '';
  for (const [cx, cy, rx, ry, n, ang, len, color, w = 1.4, op = 0.7] of areas) {
    for (let i = 0; i < n; i++) {
      const t = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random());
      const x = cx + Math.cos(t) * rx * r, y = cy + Math.sin(t) * ry * r;
      const a = (ang + rand(-22, 22)) * Math.PI / 180, l = len * rand(0.6, 1.3);
      const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
      const bx = (x + x2) / 2 + rand(-1.5, 1.5), by = (y + y2) / 2 + rand(-1.5, 1.5);
      s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${bx.toFixed(1)} ${by.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${op}"/>`;
    }
  }
  return s;
}

// A jointed leg: thigh swings at the hip, the lower leg bends at the knee, each on its own gait curve.
// o: phase offset (fraction of a stride). front: front-leg curves, else hind-leg curves.
function jointLeg({ x, y, up, lo, w1, w2, o, front, fill, shade, foot, footW = 0, hairy = '' }) {
  const kx = x, ky = y + up;
  const ku = front ? 'rl-fu' : 'rl-hu', kl = front ? 'rl-fl' : 'rl-hl';
  const thigh = `<ellipse cx="${x}" cy="${y}" rx="${w1}" ry="${w1 * 1.15}" fill="${fill}"/><path d="M${x - w1} ${y} C${x - w1 * 0.9} ${y + up * 0.55} ${kx - w2 * 1.1} ${ky - 4} ${kx - w2} ${ky} L${kx + w2} ${ky} C${kx + w2 * 1.3} ${ky - 6} ${x + w1 * 1.05} ${y + up * 0.45} ${x + w1} ${y} Z" fill="${fill}"/><circle cx="${kx}" cy="${ky}" r="${w2}" fill="${fill}"/>`;
  const fy = ky + lo;
  const lower = `<circle cx="${kx}" cy="${ky}" r="${w2 * 0.95}" fill="${shade}"/><path d="M${kx - w2} ${ky} C${kx - w2 * 0.8} ${ky + lo * 0.4} ${kx - w2 * 0.6} ${fy - 8} ${kx - w2 * 0.6} ${fy - 3} L${kx + w2 * 0.7} ${fy - 3} C${kx + w2 * 0.7} ${fy - 8} ${kx + w2 * 0.9} ${ky + lo * 0.4} ${kx + w2} ${ky} Z" fill="${shade}"/>`;
  const f = footW
    ? `<ellipse cx="${kx + 2}" cy="${fy - 1}" rx="${footW}" ry="4" fill="${foot}"/>`
    : `<path d="M${kx - w2 * 0.8} ${fy - 4} L${kx + w2 * 0.9} ${fy - 4} L${kx + w2 + 2} ${fy + 2} L${kx - w2 - 1} ${fy + 2} Z" fill="${foot}"/>`;
  return `<g class="rl" style="--k:${ku};--o:${o};transform-origin:${x}px ${y}px">${thigh}${hairy}
    <g class="rl" style="--k:${kl};--o:${o};transform-origin:${kx}px ${ky}px">${lower}${f}</g></g>`;
}

// Bills: an American bison: shaggy dark cape and beard, hump, short horns. Blue and red rim light.
function bisonSvg(near) {
  const id = 'bs' + ++uid;
  const dark = '#24160d', mid = '#3d2716', light = '#6b4a2c', hind = '#5a3c22';
  const legs = (pairFar) => {
    const c = pairFar ? '#1a0f08' : dark, sh = pairFar ? '#140b06' : '#1d120a';
    return pairFar
      ? jointLeg({ x: 96, y: 108, up: 30, lo: 30, w1: 14, w2: 6.5, o: -0.1, front: false, fill: c, shade: sh, foot: '#0a0705' })
        + jointLeg({ x: 214, y: 112, up: 28, lo: 30, w1: 13, w2: 7, o: -0.55, front: true, fill: c, shade: sh, foot: '#0a0705' })
      : jointLeg({ x: 82, y: 108, up: 30, lo: 30, w1: 15, w2: 7, o: 0, front: false, fill: c, shade: sh, foot: '#0a0705' })
        + jointLeg({ x: 200, y: 112, up: 28, lo: 30, w1: 14, w2: 7.5, o: -0.45, front: true, fill: c, shade: sh, foot: '#0a0705',
          hairy: `<path d="M186 108 C184 126 188 140 194 148 L208 144 C212 132 214 120 214 108 Z" fill="${dark}"/>${furStrokes([[200, 130, 10, 14, 26, 100, 8, "#3a2615", 1.4, 0.8]])}` });
  };
  const body = 'M52 78 C56 64 74 56 98 56 C122 54 140 46 156 34 C170 22 190 16 206 22 C222 28 234 40 244 54 C254 60 264 70 272 84 C280 96 286 106 286 116 C284 124 276 128 268 126 C262 132 258 142 254 152 C246 150 240 144 236 138 C230 140 222 140 214 136 C196 134 176 132 150 130 C126 128 104 128 88 124 C66 120 54 104 52 78 Z';
  return `<svg class="sc-svg" viewBox="0 0 300 175" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${hind}"/><stop offset=".42" stop-color="${light}"/><stop offset=".58" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
      <radialGradient id="${id}sh"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <clipPath id="${id}c"><path d="${body}"/></clipPath>
    </defs>
    <ellipse class="rr-shadow" style="transform-origin:160px 170px" cx="160" cy="170" rx="120" ry="7" fill="url(#${id}sh)"/>
    <g class="rr-body" style="transform-origin:160px 150px">
      ${legs(true)}${legs(false)}
      <g class="rr-tail" style="transform-origin:54px 76px"><path d="M54 76 C44 82 40 96 42 110" stroke="${hind}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M42 106 C36 112 38 122 44 124 C48 118 47 110 42 106 Z" fill="${dark}"/></g>
      <path d="${body}" fill="url(#${id})"/>
      <g clip-path="url(#${id}c)">
        ${furStrokes([[200, 60, 46, 36, 150, 100, 9, '#7a5634', 1.6, 0.55], [190, 50, 36, 22, 70, 120, 7, '#94704a', 1.2, 0.5], [240, 95, 30, 30, 90, 95, 10, '#120a05', 1.8, 0.6], [110, 90, 50, 26, 70, 170, 7, '#3a2615', 1.2, 0.45], [100, 70, 40, 12, 40, 175, 6, '#8a6a48', 1, 0.4]])}
        <path d="${body}" fill="url(#${id}v)"/>
        <ellipse cx="268" cy="96" rx="26" ry="30" fill="#0e0804" opacity=".45"/>
      </g>
      <path d="M262 124 C258 134 256 144 254 154 C248 152 242 146 238 138 C232 128 236 118 244 116 Z" fill="#160d07"/>
      ${furStrokes([[250, 138, 10, 14, 30, 95, 8, '#2e1d10', 1.3, 0.8]])}
      <path d="M258 76 C262 72 268 70 270 62 C271 58 270 54 268 52 C274 56 276 64 272 72 C268 78 262 80 258 80 Z" fill="#1b1410"/>
      <path d="M262 74 C266 72 269 66 269 60" stroke="#a49a8e" stroke-width="1.1" fill="none" opacity=".6"/>
      <ellipse cx="270" cy="90" rx="3.4" ry="2.6" fill="#0a0604"/><circle cx="271" cy="89" r=".9" fill="#fff" opacity=".85"/>
      <path d="M262 84 C266 82 272 83 276 86" stroke="#120a05" stroke-width="2" fill="none" opacity=".8"/>
      <ellipse cx="284" cy="112" rx="2.4" ry="1.7" fill="#050302"/>
      <path d="M276 118 C280 121 284 121 286 118" stroke="#050302" stroke-width="1.2" fill="none"/>
    </g>
  </svg>`;
}

// Lions: a tawny lion in profile with a full dark mane and tufted tail, lit with Honolulu blue.
function lionRealSvg() {
  const id = 'lr' + ++uid;
  const coat = '#c8964f', coatD = '#9a6a30', belly = '#ecd0a0';
  const legs = (far) => {
    const c = far ? '#94642e' : '#c08a48', sh = far ? '#80552a' : '#b07c40', ft = far ? '#7a5028' : '#c99554';
    return far
      ? jointLeg({ x: 96, y: 96, up: 34, lo: 30, w1: 17, w2: 7.5, o: -0.12, front: false, fill: c, shade: sh, foot: ft, footW: 8 })
        + jointLeg({ x: 204, y: 100, up: 30, lo: 30, w1: 14, w2: 8.5, o: -0.58, front: true, fill: c, shade: sh, foot: ft, footW: 8.5 })
      : jointLeg({ x: 84, y: 96, up: 34, lo: 30, w1: 18, w2: 8, o: 0, front: false, fill: c, shade: sh, foot: ft, footW: 9 })
        + jointLeg({ x: 192, y: 100, up: 30, lo: 30, w1: 15, w2: 9, o: -0.46, front: true, fill: c, shade: sh, foot: ft, footW: 9 });
  };
  const body = 'M62 62 C90 56 130 62 150 60 C165 58 180 52 196 54 C204 58 212 80 214 104 C214 116 212 124 208 128 C200 130 194 128 188 124 C168 118 140 114 112 118 C98 122 88 124 80 122 C66 116 56 100 54 84 C54 74 56 66 62 62 Z';
  const maneBase = 'M226 32 C212 26 194 34 186 50 C178 66 176 88 184 106 C190 120 202 130 214 132 C222 122 230 108 238 94 C246 84 248 68 246 56 C242 42 236 34 226 32 Z';
  const face = 'M232 42 C242 34 256 38 262 46 C268 52 276 58 280 64 C282 70 278 74 272 75 C264 78 256 80 250 82 C242 84 236 80 233 72 C230 62 229 50 232 42 Z';
  let mane = '';
  for (let i = 0; i < 170; i++) {
    const a = rand(-220, 60) * Math.PI / 180, cx = 214, cy = 80;
    const r0 = rand(26, 40), r1 = r0 + rand(6, 12);
    const x0 = cx + Math.cos(a) * r0 * 0.9, y0 = cy + Math.sin(a) * r0 * 1.2, x1 = cx + Math.cos(a) * r1 * 0.9 - 7, y1 = cy + Math.sin(a) * r1 * 1.2 + 5;
    const c = ['#4a2a12', '#5e3818', '#7a4a20', '#3a200c', '#9a6630', '#6a3e1a'][i % 6];
    mane += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} Q${((x0 + x1) / 2 + rand(-4, 4)).toFixed(1)} ${((y0 + y1) / 2 + rand(-4, 4)).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${c}" stroke-width="${rand(2, 4.5).toFixed(1)}" stroke-linecap="round" fill="none"/>`;
  }
  const maneIn = furStrokes([[214, 80, 34, 50, 220, 115, 11, '#7a4a20', 2.2, 0.8], [214, 80, 30, 46, 120, 100, 9, '#b07a3c', 1.6, 0.6], [200, 110, 18, 20, 40, 95, 10, '#3a200c', 2, 0.7]]);
  return `<svg class="sc-svg" viewBox="0 0 300 172" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${coatD}"/><stop offset=".35" stop-color="${coat}"/><stop offset=".78" stop-color="${belly}"/><stop offset="1" stop-color="#d9b47a"/></linearGradient>
      <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a87436"/><stop offset=".5" stop-color="${coat}"/><stop offset="1" stop-color="#e2bd84"/></linearGradient>
      <radialGradient id="${id}m" cx=".4" cy=".35"><stop offset="0" stop-color="#f0c888" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}d"><stop offset="0" stop-color="#4a2c10" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}sh"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}mn" cx=".65" cy=".35" r=".75"><stop offset="0" stop-color="#8a5626"/><stop offset=".6" stop-color="#5a3416"/><stop offset="1" stop-color="#341c0a"/></radialGradient>
      <clipPath id="${id}c"><path d="${body}"/></clipPath>
      <clipPath id="${id}mc"><path d="${maneBase}"/></clipPath>
      <clipPath id="${id}fc"><path d="${face}"/></clipPath>
    </defs>
    <ellipse class="rr-shadow" style="transform-origin:150px 160px" cx="150" cy="164" rx="112" ry="6" fill="url(#${id}sh)"/>
    <g class="rr-body" style="transform-origin:150px 140px"><g class="rr-spine" style="transform-origin:140px 90px">
      ${legs(true)}
      <g class="rr-tail" style="transform-origin:60px 66px"><path d="M60 66 C40 60 26 66 16 54" stroke="${coatD}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M60 66 C40 60 26 66 16 54" stroke="${coat}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M18 56 C10 58 4 52 6 46 C10 44 16 46 20 52 Z" fill="#3a200c"/>${furStrokes([[12, 51, 6, 5, 14, 200, 5, '#5e3818', 1.4, 0.9]])}</g>
      ${legs(false)}
      <path d="${body}" fill="url(#${id})"/>
      <g clip-path="url(#${id}c)">
        <ellipse cx="84" cy="84" rx="28" ry="24" fill="url(#${id}m)"/><ellipse cx="180" cy="84" rx="22" ry="26" fill="url(#${id}m)"/>
        <ellipse cx="140" cy="104" rx="40" ry="12" fill="url(#${id}d)"/>
        ${furStrokes([[130, 74, 72, 16, 110, 178, 6, '#a87436', 1, 0.4], [130, 110, 66, 9, 60, 175, 5, '#f6dcae', 1, 0.45]])}
      </g>
      ${mane}
      <path d="${maneBase}" fill="url(#${id}mn)"/>
      <g clip-path="url(#${id}mc)">${maneIn}</g>
      <path d="M236 40 C232 32 238 26 244 30 C246 34 244 38 240 42 Z" fill="${coatD}"/><path d="M238 36 C238 32 241 31 242 33" stroke="#3a200c" stroke-width="1.4" fill="none"/>
      <path d="${face}" fill="url(#${id}f)"/>
      <g clip-path="url(#${id}fc)">
        <path d="M232 52 C244 50 256 52 268 58" stroke="#8a5a28" stroke-width="3" fill="none" opacity=".45"/>
        <path d="M256 66 C262 72 270 76 278 74 L282 82 L250 86 Z" fill="#f3e2c4"/>
        ${furStrokes([[250, 60, 16, 14, 60, 185, 4, '#a87436', 0.9, 0.45]])}
      </g>
      <path d="M274 59 C278 58 282 62 281 66 C279 68 275 68 273 66 C272 63 272 60 274 59 Z" fill="#3a2418"/>
      <path d="M277 67 L276 71 C272 74 266 74 262 72" stroke="#3a2418" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="262" cy="66" r=".8" fill="#3a2418"/><circle cx="265" cy="68" r=".8" fill="#3a2418"/><circle cx="261" cy="70" r=".8" fill="#3a2418"/>
      <path d="M240 48 C246 45 252 46 255 49" stroke="#5a3818" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M244 52 C247 49 252 49 254 52 C251 54 247 54 244 52 Z" fill="#c98a1c" stroke="#2a180a" stroke-width="1"/><circle cx="250" cy="51.6" r="1.3" fill="#111"/>
      <path d="M254 52 C258 54 262 58 264 62" stroke="#2a180a" stroke-width="1" fill="none" opacity=".6"/>
    </g></g>
  </svg>`;
}

// Birds in the realistic style: one drawing, a palette per team.
const RBIRDS = {
  raven: { wa: '#15111f', wb: '#1d1730', wfa: '#0c0a14', wfb: '#100c1a', sheen: '#3c2f6e', sheenFar: '#2a2248', quill: '#4b3d78', edge: '#05040a',
    body: ['#3a2d66', '#1a1430', '#0b0912', '#1c2240'], head: null, tail: '#120e1e', beak: 'raven', beakC: ['#1a1530', '#2a2a3a', '#0a0a10'], eye: '#0a0812', glint: '#d8d0ff',
    rim: '#8a72ff', legs: '#111', fur: ['#4b3d82', '#2b3360'], throat: '#241c3c', glow: 'rgba(150,110,255,.65)' },
  eagle: { wa: '#3a2614', wb: '#4a3018', wfa: '#24170c', wfb: '#2c1c0e', sheen: '#0d6b74', sheenFar: '#064046', quill: '#8a6a40', edge: '#140c06',
    body: ['#5a3a1c', '#3e2812', '#2a1a0c', '#3a2a18'], head: ['#ffffff', '#dfe3e6'], tail: '#f4f4f2', beak: 'hook', beakC: ['#ffd23a', '#f0b400', '#c98a00'], eye: '#f2d64a', glint: '#fff',
    rim: '#A5ACAF', legs: '#e6b422', fur: ['#7a5630', '#5a3c1e'], throat: '#e8eaec', glow: 'rgba(0,76,84,.85)' },
  falcon: { wa: '#2a2e34', wb: '#3a3f46', wfa: '#1a1d22', wfb: '#22262b', sheen: '#A71930', sheenFar: '#6a1020', quill: '#8a9098', edge: '#0a0b0d',
    body: ['#3a3f46', '#8a8a86', '#e8e2d4', '#d8d0bc'], head: ['#1a1c20', '#2a2d32'], tail: '#3a3f46', beak: 'hook', beakC: ['#9aa3ad', '#6a737d', '#2a2f35'], eye: '#1a1208', glint: '#fff',
    rim: '#e0485f', legs: '#ffc72c', fur: ['#5a6068', '#2a2d32'], throat: '#f0ece2', bars: true, malar: true, cere: '#ffc72c', glow: 'rgba(167,25,48,.85)' },
  cardinal: { wa: '#8a1426', wb: '#a51a30', wfa: '#5a0a18', wfb: '#6e1020', sheen: '#e0485f', sheenFar: '#a02a3e', quill: '#ff8a9a', edge: '#3a0610',
    body: ['#e02a46', '#c41f3a', '#a51a30', '#8a1426'], head: ['#ea3450', '#c41f3a'], tail: '#8a1426', beak: 'cone', beakC: ['#ffb347', '#f5a623', '#d88a10'], eye: '#111', glint: '#fff',
    rim: '#ff9a7a', legs: '#7a6a6a', fur: ['#ff5a70', '#8a1426'], throat: '#c41f3a', crest: true, mask: true, glow: 'rgba(255,182,18,.7)' },
  seahawk: { wa: '#1d2a3a', wb: '#2a3a4e', wfa: '#121c28', wfb: '#18242f', sheen: '#69BE28', sheenFar: '#3a7a18', quill: '#8a9aaa', edge: '#060a10',
    body: ['#2a3a4e', '#a5b0ba', '#f4f6f8', '#e6eaee'], head: ['#ffffff', '#e6eaee'], tail: '#2a3a4e', beak: 'hook', beakC: ['#3a4652', '#22303c', '#10181e'], eye: '#ffd84a', glint: '#fff',
    rim: '#A5ACAF', legs: '#c9d2a0', fur: ['#5a6a7a', '#cfd6dc'], throat: '#f4f6f8', stripe: '#002244', glow: 'rgba(105,190,40,.75)' },
};

function birdRealSvg(p = RBIRDS.raven) {
  const id = 'rv' + ++uid;
  const primary = (x, y, a, len, w, c) => `<path d="M0 ${-w} C${len * 0.55} ${-w * 1.1} ${len * 0.92} ${-w * 0.5} ${len} 0 C${len * 0.92} ${w * 0.4} ${len * 0.55} ${w} 0 ${w} Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}" stroke="${p.edge}" stroke-width=".8"/><path d="M2 0 L${len * 0.9} 0" transform="translate(${x} ${y}) rotate(${a})" stroke="${p.quill}" stroke-width=".7" opacity=".7"/>`;
  const wing = (far) => {
    const a = far ? p.wfa : p.wa, b = far ? p.wfb : p.wb, sheen = far ? p.sheenFar : p.sheen;
    let hand = '', arm = '';
    for (let i = 0; i < 8; i++) hand += primary(118, 30, 212 + i * 6.5, 76 - i * 2, 8, i % 2 ? a : b);
    for (let i = 0; i < 8; i++) { const t = i / 7; arm += primary(124 + t * 34, 34 + t * 54, 166 - t * 10, 50 - t * 10, 10, i % 2 ? b : a); }
    arm += `<path d="M160 94 C148 70 132 48 116 34 C112 48 116 60 126 72 C136 84 146 92 156 98 Z" fill="${a}" opacity=".9"/>`;
    for (let i = 0; i < 6; i++) { const t = i / 5; arm += primary(120 + t * 34, 40 + t * 50, 150 - t * 6, 26, 6, b); }
    arm += `<path d="M162 92 C148 66 130 42 114 30 C110 36 112 42 118 46 C134 60 146 76 154 96 Z" fill="${b}"/>`;
    arm += `<path d="M156 86 C146 66 132 48 118 38" stroke="${sheen}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`;
    arm += furStrokes([[138, 60, 16, 22, 40, 225, 7, sheen, 1, 0.6]]);
    return `<g class="rv-arm ${far ? 'far' : ''}" style="transform-origin:160px 94px">${arm}<g class="rv-hand ${far ? 'far' : ''}" style="transform-origin:118px 36px">${hand}</g></g>`;
  };
  const head = p.head || [p.body[0], p.body[2]];
  const beak = p.beak === 'hook'
    ? `<path d="M226 80 C238 77 250 82 254 92 C256 100 252 104 247 103 C249 98 247 94 243 93 L230 100 Z" fill="url(#${id}b)" stroke="${p.edge}" stroke-width="1"/>${p.cere ? `<path d="M226 80 C230 78 234 79 236 82 L230 90 Z" fill="${p.cere}"/>` : ''}<path d="M230 98 L244 94" stroke="${p.edge}" stroke-width="1"/>`
    : p.beak === 'cone'
      ? `<path d="M226 80 C236 82 244 86 250 92 C244 96 236 99 228 100 Z" fill="url(#${id}b)" stroke="${p.edge}" stroke-width="1"/><path d="M228 91 L249 92" stroke="${p.edge}" stroke-width=".9"/>`
      : `<path d="M226 80 C240 80 256 86 262 94 C252 96 242 98 230 100 Z" fill="url(#${id}b)" stroke="${p.edge}" stroke-width="1"/><path d="M230 100 C240 99 250 97 258 95" stroke="${p.edge}" stroke-width="1.2"/><path d="M226 82 C232 80 238 82 240 86" stroke="#2a2440" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const headPath = 'M182 100 C182 82 196 70 212 72 C222 73 228 78 230 86 L228 102 C216 112 196 112 182 104 Z';
  return `<svg class="sc-svg" viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${p.body[0]}"/><stop offset=".3" stop-color="${p.body[1]}"/><stop offset=".7" stop-color="${p.body[2]}"/><stop offset="1" stop-color="${p.body[3]}"/></linearGradient>
      <linearGradient id="${id}h" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="${head[0]}"/><stop offset="1" stop-color="${head[1]}"/></linearGradient>
      <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.beakC[0]}"/><stop offset=".6" stop-color="${p.beakC[1]}"/><stop offset="1" stop-color="${p.beakC[2]}"/></linearGradient>
      <clipPath id="${id}c"><path d="M88 108 C106 86 150 80 188 88 C208 92 214 108 202 118 C178 130 122 130 88 118 Z"/></clipPath>
      <clipPath id="${id}hc"><path d="${headPath}"/></clipPath>
    </defs>
    ${wing(true)}
    ${[[-10, 64], [-4, 70], [2, 72], [8, 70], [14, 64]].map(([a, l]) => primary(96, 108, 180 + a, l, 7, p.tail)).join('')}
    <path d="M88 108 C106 86 150 80 188 88 C208 92 214 108 202 118 C178 130 122 130 88 118 Z" fill="url(#${id})"/>
    <g clip-path="url(#${id}c)">
      ${furStrokes([[150, 104, 46, 10, 60, 182, 6, p.fur[0], 1, 0.5], [150, 116, 40, 6, 30, 178, 5, p.fur[1], 1, 0.5]])}
      ${p.bars ? furStrokes([[160, 118, 40, 8, 70, 175, 4, '#3a3a40', 1.3, 0.7]]) : ''}
    </g>
    <path d="M196 116 C188 126 180 132 172 134 C178 126 182 120 184 114 Z" fill="${p.throat}"/>
    ${furStrokes([[190, 120, 10, 8, 26, 115, 7, p.throat, 1.3, 0.9]])}
    ${p.crest ? `<path d="M196 78 C190 62 192 50 200 44 C202 54 206 62 212 70 Z" fill="${head[0]}"/>${furStrokes([[198, 60, 5, 12, 14, 250, 7, head[1], 1.2, 0.8]])}` : ''}
    <path d="${headPath}" fill="url(#${id}h)"/>
    <g clip-path="url(#${id}hc)">
      ${furStrokes([[204, 92, 22, 16, 50, 160, 5, head[1], 1, 0.6]])}
      ${p.malar ? `<path d="M214 86 C210 96 210 104 214 110 L222 108 C220 100 220 94 222 88 Z" fill="#14161a"/>${furStrokes([[212, 102, 14, 6, 26, 175, 4, '#3a3a40', 1.2, 0.7]])}` : ''}
      ${p.stripe ? `<path d="M208 86 C200 88 190 92 182 98 L184 104 C194 98 204 94 214 92 Z" fill="${p.stripe}"/>` : ''}
      ${p.mask ? `<path d="M212 78 C220 76 228 80 230 86 L229 102 C222 104 216 100 214 94 C212 88 210 82 212 78 Z" fill="#111"/>` : ''}
    </g>
    ${beak}
    <circle cx="216" cy="84" r="2.8" fill="${p.eye}" stroke="#0a0812" stroke-width="1"/><circle cx="216.2" cy="84" r="1.3" fill="#0a0812"/><circle cx="216.9" cy="83.2" r=".8" fill="${p.glint}"/>
    ${p.beak === 'hook' ? `<path d="M208 80 C213 78 219 79 223 82" stroke="${p.edge}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>` : ''}
    <path d="M192 78 C204 70 218 70 228 78" stroke="${p.rim}" stroke-width="2" fill="none" opacity=".75"/>
    <path d="M100 96 C126 86 160 84 184 88" stroke="${p.rim}" stroke-width="1.8" fill="none" opacity=".6"/>
    <path d="M150 118 L146 130 L140 134 M154 118 L152 132 L148 136" stroke="${p.legs}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${wing(false)}
  </svg>`;
}

function stampedeReal(fx, m) {
  fx.classList.add('scene-shake');
  const layer = el(fx, 'scene-layer');
  const herd = [
    // [size, top (vh), delay (s), duration (s), near?]
    [0.55, 46, 0.05, 1.95, 0], [0.62, 50, 0.38, 1.9, 0], [0.58, 44, 0.62, 2.0, 0],
    [0.95, 56, 0.0, 1.65, 1], [1.12, 63, 0.3, 1.6, 1], [0.9, 54, 0.55, 1.7, 1],
  ];
  herd.forEach(([s, top, delay, d, near], i) => {
    const b = el(layer, 'rr-run' + (near ? '' : ' far'), bisonSvg(near));
    if (near) b.style.filter = 'drop-shadow(0 0 .8vmin rgba(40,100,230,.75)) drop-shadow(0 0 .25vmin rgba(198,12,48,.8))';
    b.style.cssText += `--s:${s};--d:${d}s;--delay:${delay}s;--g:.44s;--phase:${-(i * 0.13).toFixed(2)}s;top:${top}vh;z-index:${near ? 3 : 1}`;
    trail(layer, s, top, delay, d, near, 8);
  });
}

function trail(layer, s, top, delay, d, near, n) {
  for (let k = 0; k < n; k++) {
    later((delay + (k / n) * d) * 1000, () => {
      const pct = (k / n) * 185 - 45;
      if (pct < -8 || pct > 100) return;
      const sz = rand(11, 19) * s;
      const p = el(layer, 'dust2');
      p.style.cssText = `left:${pct}vw;top:calc(${top}vh + ${s * 17}vmin);width:${sz}vmin;height:${sz * 0.65}vmin;z-index:${near ? 2 : 0}`;
      if (near) for (let j = 0; j < 3; j++) {
        const c = el(layer, 'clod');
        c.style.cssText = `left:${pct + 8 * s}vw;top:calc(${top}vh + ${s * 21}vmin);--dx:${rand(-6, -2)}vw;z-index:4`;
      }
    });
  }
}

function lionReal(fx, m) {
  const layer = el(fx, 'scene-layer');
  const b = el(layer, 'rr-run', lionRealSvg());
  b.style.cssText += `--s:1.35;--d:1.95s;--delay:.05s;--g:.4s;--phase:0s;top:50vh;z-index:3;filter:drop-shadow(0 0 1vmin rgba(0,118,182,.75))`;
  trail(layer, 1.35, 50, 0.05, 1.95, true, 7);
}

function birdReal(fx, m, kind = 'raven') {
  const p = RBIRDS[kind];
  const layer = el(fx, 'scene-layer');
  for (let i = 0; i < 10; i++) later(i * 110, () => { const w = el(layer, 'rv-wind'); w.style.cssText = `left:${rand(-10, 60)}vw;top:${rand(14, 70)}vh;width:${rand(14, 26)}vw`; });
  const b = el(layer, 'rv-fly', birdRealSvg(p));
  b.style.filter = `drop-shadow(0 0 1.1vmin ${p.glow}) drop-shadow(0 2.4vmin 1.6vmin rgba(0,0,0,.55))`;
  for (let i = 0; i < 8; i++) later(500 + i * 130, () => {
    const f = el(layer, 'feather', featherSvg(p.wb, p.quill));
    f.style.cssText = `left:${15 + i * 8 + rand(-3, 3)}vw;top:${rand(30, 48)}vh;--dx:${rand(-8, 8)}vw;--r0:${rand(-60, 60)}deg`;
  });
}

// ---------- realistic four-legged animals (shared frame) ----------
// body: outline path. g: [top, mid, belly] coat colours. legs(far): leg markup. under/over: extra markup behind or on top.
function quadSvg({ vb = '0 0 300 180', shadow = [150, 172, 112], body, g, fur = [], legs, tail = '', under = '', over = '', inside = '', spine = false }) {
  const id = 'q' + ++uid;
  const inner = `${legs(true)}${tail}${legs(false)}${under}
      <path d="${body}" fill="url(#${id})"/>
      <g clip-path="url(#${id}c)">${inside}${furStrokes(fur)}<path d="${body}" fill="url(#${id}v)"/></g>
      ${over}`;
  return `<svg class="sc-svg" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset=".45" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient>
      <linearGradient id="${id}v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".4" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient>
      <radialGradient id="${id}sh"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <clipPath id="${id}c"><path d="${body}"/></clipPath>
    </defs>
    <ellipse class="rr-shadow" style="transform-origin:${shadow[0]}px ${shadow[1]}px" cx="${shadow[0]}" cy="${shadow[1]}" rx="${shadow[2]}" ry="6" fill="url(#${id}sh)"/>
    <g class="rr-body" style="transform-origin:150px 150px">${spine ? `<g class="rr-spine" style="transform-origin:140px 90px">${inner}</g>` : inner}</g>
  </svg>`;
}
const legSet = (o) => (far) => {
  const c = far ? o.far : o.fill, sh = far ? o.farShade || o.far : o.shade, ft = far ? o.farFoot || o.foot : o.foot;
  const L = (x, y, up, lo, w1, w2, ph, front) => jointLeg({ x, y, up, lo, w1, w2, o: ph, front, fill: c, shade: sh, foot: ft, footW: o.paw || 0, hairy: front && !far && o.hairy ? o.hairy : '' });
  const [h, f] = o.at;
  return far ? L(h[0] + 12, h[1], h[2], h[3], h[4], h[5], -0.12, false) + L(f[0] + 12, f[1], f[2], f[3], f[4], f[5], -0.58, true)
    : L(h[0], h[1], h[2], h[3], h[4], h[5], 0, false) + L(f[0], f[1], f[2], f[3], f[4], f[5], -0.46, true);
};
function hairTail(x, y, pts, color, n = 26, w = 2.4) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const dx = rand(-6, 6), dy = rand(-4, 8);
    s += `<path d="M${x} ${y} C${pts[0] + dx} ${pts[1] + dy} ${pts[2] + dx * 1.5} ${pts[3] + dy} ${pts[4] + dx * 2} ${pts[5] + dy * 1.5}" stroke="${color[i % color.length]}" stroke-width="${rand(w * 0.6, w * 1.3).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  }
  return `<g class="rr-tail" style="transform-origin:${x}px ${y}px">${s}</g>`;
}

// Horse: chestnut by default; coat/mane/blaze can change (white colt, cowboy's horse). rider: a generic cowboy with a lasso.
function horseRealSvg({ coat = ['#7a3a16', '#a4521e', '#c87a42'], mane = ['#2a160a', '#3a200e', '#1a0e06'], leg = '#6a3212', hoof = '#1e1410', blaze = true, socks = '', rider = null } = {}) {
  const body = 'M58 74 C60 60 76 54 96 56 C130 58 160 56 182 54 C192 46 202 34 214 24 C222 16 232 12 242 14 C250 14 256 18 262 26 L284 52 C288 58 286 64 280 64 C272 64 264 60 258 58 C250 56 244 58 238 64 C228 76 220 92 214 104 C210 114 202 120 192 120 C170 122 140 122 116 120 C96 120 80 118 70 112 C60 104 56 90 58 74 Z';
  let maneS = '';
  for (let i = 0; i < 34; i++) { const t = i / 33, x = 238 - t * 56, y = 16 + t * 38; maneS += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} C${(x - 8).toFixed(1)} ${(y + 2).toFixed(1)} ${(x - 14 - rand(0, 6)).toFixed(1)} ${(y + 8).toFixed(1)} ${(x - 20 - rand(0, 8)).toFixed(1)} ${(y + 14 + rand(0, 6)).toFixed(1)}" stroke="${mane[i % 3]}" stroke-width="${rand(2, 3.6).toFixed(1)}" fill="none" stroke-linecap="round"/>`; }
  const sock = socks ? `<rect x="-20" y="0" width="40" height="0" fill="none"/>` : '';
  const riderS = rider ? `
      <path d="M132 60 C124 40 128 22 140 16 L156 18 C162 30 160 48 154 62 Z" fill="${rider.shirt}"/>
      <path d="M138 60 L130 92 L140 94 L150 64 Z" fill="${rider.jeans}"/><path d="M128 90 L144 92 L144 98 L126 98 Z" fill="#3a2414"/>
      <circle cx="148" cy="10" r="8" fill="${rider.skin}"/>
      <path d="M134 4 C138 -6 158 -6 162 4 Z" fill="${rider.hat}"/><path d="M128 5 C140 1 156 1 168 5 C160 8 136 8 128 5 Z" fill="${rider.hat}"/>
      <path d="M154 22 C164 24 176 22 186 14" stroke="${rider.shirt}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M140 24 C150 14 156 2 160 -12" stroke="${rider.shirt}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g class="lasso" style="transform-origin:160px -30px"><ellipse cx="160" cy="-30" rx="40" ry="11" fill="none" stroke="#d8b47a" stroke-width="3"/><ellipse cx="160" cy="-30" rx="40" ry="11" fill="none" stroke="#8a6a3a" stroke-width="1" stroke-dasharray="3 4"/></g>
      <path d="M160 -12 L160 -20" stroke="#d8b47a" stroke-width="3"/>
      <path d="M186 14 C210 30 230 30 250 30" stroke="#3a2414" stroke-width="1.4" fill="none"/>
      <path d="M118 58 C122 50 136 50 152 54 L156 62 C142 64 126 64 118 58 Z" fill="#6a3a1a"/>` : '';
  return quadSvg({ vb: '0 -50 300 240', shadow: [150, 186, 110], body, g: coat,
    fur: [[130, 66, 70, 12, 70, 178, 7, coat[2], 1, 0.35], [130, 100, 60, 8, 40, 178, 6, coat[0], 1, 0.4]],
    inside: `<path d="M200 60 C210 44 222 30 236 22" stroke="#000" stroke-width="8" opacity=".12" fill="none"/>`,
    legs: legSet({ fill: leg, shade: socks || leg, far: '#3a1a08', farShade: '#2e1406', foot: hoof, at: [[82, 96, 38, 46, 16, 6], [194, 98, 36, 48, 13, 5.5]] }),
    tail: hairTail(60, 70, [44, 76, 34, 96, 30, 124], mane, 30, 3),
    over: `${maneS}
      <path d="M240 18 L244 2 L250 18 Z" fill="${coat[0]}"/><path d="M243 14 L245 6 L247 14 Z" fill="#000" opacity=".4"/>
      ${blaze ? '<path d="M252 22 C258 30 270 42 280 54 L276 58 C266 48 256 36 250 26 Z" fill="#f4efe6" opacity=".92"/>' : ''}
      <ellipse cx="250" cy="30" rx="3.2" ry="2.4" fill="#0a0604"/><circle cx="251" cy="29.2" r=".9" fill="#fff" opacity=".9"/>
      <path d="M246 26 C249 24 253 25 255 27" stroke="#000" stroke-width="1" fill="none" opacity=".5"/>
      <ellipse cx="280" cy="56" rx="2.2" ry="1.6" fill="#0a0604"/><path d="M270 62 C274 64 278 64 282 62" stroke="#0a0604" stroke-width="1" fill="none"/>
      ${riderS}` });
}

// Rams: a bighorn ram, tan with a white rump, massive curled horn.
function ramRealSvg() {
  const body = 'M58 76 C60 62 76 56 96 56 C130 56 160 54 186 56 C198 52 208 46 218 46 C232 44 246 50 256 60 L272 76 C276 82 274 88 268 88 C262 90 256 88 250 86 C240 88 232 92 226 100 C218 112 208 118 196 120 L116 120 C92 120 70 114 62 102 C58 94 56 86 58 76 Z';
  return quadSvg({ body, g: ['#7a5a3a', '#9a7a56', '#d8c8b0'],
    fur: [[140, 74, 70, 16, 120, 178, 6, '#b89a74', 1, 0.45], [140, 106, 60, 10, 50, 178, 5, '#5a4028', 1, 0.4]],
    inside: `<ellipse cx="66" cy="90" rx="16" ry="26" fill="#f2ece0"/><path d="M70 112 C110 118 160 118 200 114 L200 124 L70 124 Z" fill="#efe6d6"/>`,
    legs: legSet({ fill: '#7a5a3a', shade: '#5a4028', far: '#4a3420', foot: '#1a120a', at: [[82, 106, 26, 32, 13, 5], [196, 108, 24, 32, 11, 4.5]] }),
    tail: '<path d="M58 72 C52 74 50 80 52 86" stroke="#5a4028" stroke-width="5" stroke-linecap="round" fill="none"/>',
    over: `<path d="M252 62 C258 70 266 78 272 84 C266 86 258 86 252 82 Z" fill="#efe6d6"/>
      <ellipse cx="249" cy="64" rx="2.8" ry="2.2" fill="#c9a030"/><circle cx="249" cy="64" r="1.2" fill="#000"/>
      <ellipse cx="270" cy="80" rx="1.8" ry="1.3" fill="#1a120a"/>
      <path transform="translate(-6 14) scale(.85)" style="transform-box:view-box" d="M232 52 C226 30 248 16 266 28 C282 40 276 66 256 70 C240 72 232 58 242 50 C250 46 258 52 256 58" stroke="url(#hn${uid})" stroke-width="13" fill="none" stroke-linecap="round"/>
      <defs><linearGradient id="hn${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2d2b0"/><stop offset=".6" stop-color="#b8a07a"/><stop offset="1" stop-color="#8a7452"/></linearGradient></defs>
      ${Array.from({ length: 14 }, (_, i) => { const a = -2.6 + i * 0.36, r = 22 - i * 0.6; return `<path transform="translate(-6 14) scale(.85)" d="M${(254 + Math.cos(a) * (r - 6)).toFixed(1)} ${(46 + Math.sin(a) * (r - 6)).toFixed(1)} L${(254 + Math.cos(a) * (r + 6)).toFixed(1)} ${(46 + Math.sin(a) * (r + 6)).toFixed(1)}" stroke="#7a6444" stroke-width="1" opacity=".6"/>`; }).join('')}
      <path d="M230 46 C236 40 242 40 246 44" stroke="#5a4028" stroke-width="3" fill="none"/>` });
}

// Bears: a big black bear with a brown muzzle.
function bearRealSvg() {
  const body = 'M50 84 C48 64 66 52 92 52 C120 48 150 46 172 52 C186 56 196 62 204 70 C216 66 232 68 244 76 C256 84 262 92 262 100 C262 108 254 112 246 112 C238 112 230 110 224 108 C218 118 208 124 196 126 L100 128 C70 126 52 110 50 84 Z';
  return quadSvg({ body, g: ['#2a2420', '#14110f', '#0a0807'], spine: true,
    fur: [[140, 70, 80, 20, 220, 170, 8, '#3e3530', 1.4, 0.6], [140, 110, 70, 12, 90, 100, 8, '#060504', 1.6, 0.7], [150, 60, 40, 8, 50, 175, 6, '#5a4a40', 1, 0.45]],
    legs: legSet({ fill: '#14110f', shade: '#0e0c0a', far: '#0a0807', foot: '#050404', paw: 11, at: [[84, 104, 30, 30, 20, 10], [192, 106, 28, 30, 18, 10]] }),
    over: `<circle cx="220" cy="68" r="8" fill="#14110f"/><circle cx="220" cy="68" r="4" fill="#3a302a"/>
      <path d="M236 92 C246 88 258 92 262 100 C262 108 254 112 246 112 C238 112 232 104 236 92 Z" fill="#8a6a4a"/>
      <ellipse cx="261" cy="98" rx="3.4" ry="2.6" fill="#050404"/><path d="M248 108 C254 110 258 108 260 106" stroke="#2a1a10" stroke-width="1.2" fill="none"/>
      <ellipse cx="236" cy="82" rx="2.4" ry="2" fill="#2a1a08"/><circle cx="236.6" cy="81.4" r=".7" fill="#fff" opacity=".8"/>` });
}

// Texans: a Texas longhorn, red-brown with white patches and huge horns.
function longhornSvg() {
  const body = 'M56 78 C58 62 74 56 96 56 C130 54 166 52 190 56 C204 58 216 64 226 72 C236 70 248 74 256 82 C264 90 268 100 266 108 C262 114 254 114 248 110 C242 114 236 118 228 120 C220 124 210 126 196 126 L110 124 C86 124 66 114 60 100 C56 92 56 86 56 78 Z';
  const id = 'lh' + uid;
  return quadSvg({ body, g: ['#7a3a1e', '#9a4a26', '#b86a3e'],
    fur: [[140, 72, 80, 16, 100, 178, 6, '#b8603a', 1, 0.35]],
    inside: `<path d="M110 60 C130 70 128 96 108 110 C92 104 90 74 110 60 Z" fill="#f2ece2"/><path d="M170 92 C186 90 196 104 190 124 L160 124 C156 108 160 96 170 92 Z" fill="#f2ece2"/><path d="M60 82 C70 80 74 96 66 108 C58 100 56 90 60 82 Z" fill="#f2ece2"/>`,
    legs: legSet({ fill: '#7a3a1e', shade: '#f2ece2', far: '#4a2210', farShade: '#3a1a0c', foot: '#1a120a', at: [[84, 108, 26, 32, 14, 6], [196, 112, 24, 32, 13, 6]] }),
    tail: '<g class="rr-tail" style="transform-origin:58px 74px"><path d="M58 74 C48 80 44 96 46 112" stroke="#7a3a1e" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M46 108 C40 114 42 124 48 126 C52 120 51 112 46 108 Z" fill="#2a160a"/></g>',
    under: `<path d="M214 104 C216 118 222 128 230 132 C232 124 230 114 226 106 Z" fill="#8a4222"/>`,
    over: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3028"/><stop offset=".3" stop-color="#e8dcc0"/><stop offset=".7" stop-color="#e8dcc0"/><stop offset="1" stop-color="#3a3028"/></linearGradient></defs>
      <path d="M206 62 C218 72 230 76 240 78 C258 76 280 66 306 46 C284 72 262 84 240 86 C226 85 214 78 206 62 Z" fill="url(#${id})"/>
      <path d="M244 86 C252 96 262 104 266 108 C260 112 252 110 246 104 Z" fill="#f2ece2"/>
      <ellipse cx="244" cy="88" rx="2.8" ry="2.2" fill="#0a0604"/><circle cx="244.8" cy="87.2" r=".8" fill="#fff" opacity=".85"/>
      <ellipse cx="264" cy="104" rx="2" ry="1.5" fill="#0a0604"/>` });
}

// Browns: a fawn-and-white English bulldog.
function bulldogSvg() {
  const body = 'M60 84 C60 70 74 64 92 64 C120 62 150 60 172 62 C184 58 196 54 208 54 C226 52 244 60 252 72 C258 82 258 94 252 102 C246 110 236 112 226 110 C220 118 208 124 194 126 L104 126 C80 124 64 110 60 84 Z';
  return quadSvg({ body, g: ['#a8763e', '#c9965a', '#e8cfa6'], spine: true,
    fur: [[140, 80, 70, 14, 60, 178, 5, '#e0b47a', 0.9, 0.35]],
    inside: `<path d="M176 74 C196 80 206 100 200 126 L160 126 C158 104 162 84 176 74 Z" fill="#f4efe6"/><path d="M222 80 C236 80 250 86 254 96 C252 106 242 112 230 110 C222 104 218 92 222 80 Z" fill="#f4efe6"/>
      <path d="M232 68 C244 66 252 72 254 80 L252 92 C244 90 236 84 232 76 Z" fill="#2a1a10" opacity=".85"/>`,
    legs: legSet({ fill: '#c9965a', shade: '#f4efe6', far: '#7a5226', farShade: '#6a4620', foot: '#e8dcc8', paw: 8, at: [[86, 108, 22, 22, 15, 7], [190, 110, 20, 22, 14, 7.5]] }),
    tail: '<path d="M60 76 C54 72 52 66 56 62" stroke="#a8763e" stroke-width="5" stroke-linecap="round" fill="none"/>',
    over: `<path d="M206 58 C200 50 204 44 212 46 C214 52 212 56 210 60 Z" fill="#6a4220"/>
      <path d="M224 64 C230 60 238 62 240 66" stroke="#3a2414" stroke-width="2" fill="none"/>
      <ellipse cx="232" cy="70" rx="3" ry="2.4" fill="#0a0604"/><circle cx="232.8" cy="69.2" r=".9" fill="#fff" opacity=".9"/>
      <path d="M248 74 C254 74 258 78 257 82 C254 84 250 84 248 82 Z" fill="#1a100a"/>
      <path d="M236 96 C244 104 252 104 256 98" stroke="#5a3a22" stroke-width="1.4" fill="none"/>
      <path d="M244 100 L246 96 L248 100 M250 99 L252 95 L254 99" fill="#fff" stroke="#fff" stroke-width=".8"/>
      <path d="M222 90 C226 100 232 108 240 110" stroke="#8a5a30" stroke-width="1.6" fill="none" opacity=".6"/>` });
}

// Big cats in profile without a mane: panther (black), jaguar (rosettes), tiger (stripes).
function catRealSvg({ coat = ['#08080a', '#16161a', '#1e1e24'], belly = '#202026', eye = '#c9e04a', spots = false, stripes = false, sheen = '#5a6a8a' } = {}) {
  const body = 'M56 80 C56 66 70 60 90 60 C116 58 146 60 166 58 C184 54 200 56 210 66 C216 58 228 52 240 54 C254 56 264 64 270 74 C274 80 272 86 266 88 C260 92 252 94 244 94 C236 98 226 100 218 104 C212 116 204 122 192 122 C170 120 142 118 114 120 C88 120 62 104 56 80 Z';
  let marks = '';
  if (spots) for (let i = 0; i < 90; i++) { const x = rand(64, 222), y = rand(62, 118), r = rand(2, 3.8); marks += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#1a120a" stroke-width="${(r * 0.45).toFixed(1)}" stroke-dasharray="${(r * 1.4).toFixed(1)} ${(r * 0.5).toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.35).toFixed(1)}" fill="#8a5a1e" opacity=".5"/>`; }
  if (stripes) for (let i = 0; i < 16; i++) { const x = 70 + i * 10 + rand(-2, 2); marks += `<path d="M${x} 58 C${x + 4} 72 ${x - 4} 86 ${x + 2} ${100 + rand(-6, 8)}" stroke="#14100c" stroke-width="${rand(3, 5).toFixed(1)}" fill="none" stroke-linecap="round"/>`; }
  return quadSvg({ body, g: [coat[0], coat[1], coat[2]], spine: true,
    fur: [[140, 74, 70, 14, 90, 178, 6, sheen, 1, 0.35]],
    inside: `<path d="M80 112 C120 118 170 118 214 108 L214 126 L80 126 Z" fill="${belly}"/>${marks}<path d="M66 70 C100 60 150 60 196 60" stroke="${sheen}" stroke-width="3" fill="none" opacity=".5"/>`,
    legs: legSet({ fill: coat[1], shade: coat[1], far: coat[0], farShade: coat[0], foot: coat[1], farFoot: coat[0], paw: 8.5, at: [[84, 98, 30, 28, 16, 7], [196, 102, 28, 28, 13, 7.5]] }),
    tail: `<g class="rr-tail" style="transform-origin:58px 72px"><path d="M58 72 C34 66 20 76 10 64 C6 58 8 52 12 50" stroke="${coat[1]}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
    over: `<path d="M232 56 C230 48 236 44 242 48 C242 52 240 56 236 58 Z" fill="${coat[0]}"/>
      <path d="M254 76 C262 78 270 80 272 76 C272 84 266 88 258 88 Z" fill="${belly}" opacity=".9"/>
      <path d="M266 70 C270 69 273 72 272 75 C270 76 267 76 266 74 Z" fill="#2a1a14"/>
      <path d="M244 66 C247 63 252 63 254 66 C251 68 247 68 244 66 Z" fill="${eye}" stroke="#000" stroke-width="1"/><ellipse cx="249.5" cy="65.8" rx=".8" ry="1.6" fill="#000"/>
      <path d="M242 62 C246 60 252 60 256 63" stroke="#000" stroke-width="1.6" fill="none" opacity=".5"/>
      <path d="M262 82 L276 80 M262 84 L276 85" stroke="#ddd" stroke-width=".5" opacity=".6"/>
      ${stripes ? '<path d="M236 60 L240 70 M246 56 L246 62 M230 70 L238 76" stroke="#14100c" stroke-width="2.4" stroke-linecap="round"/>' : ''}` });
}

// ---------- realistic scenes for the rest of the animals ----------
function herdReal(fx, art, herd, gait = '.42s', glow = null, shake = true) {
  if (shake) fx.classList.add('scene-shake');
  const layer = el(fx, 'scene-layer');
  herd.forEach(([s, top, delay, d, near], i) => {
    const b = el(layer, 'rr-run' + (near ? '' : ' far'), art(near));
    b.style.cssText += `--s:${s};--d:${d}s;--delay:${delay}s;--g:${gait};--phase:${-(i * 0.13).toFixed(2)}s;top:${top}vh;z-index:${near ? 3 : 1}`;
    if (near && glow) b.style.filter = `drop-shadow(0 0 .9vmin ${glow})`;
    trail(layer, s, top, delay, d, near, 8);
  });
}
const R_HERD = [[0.55, 46, 0.05, 1.95, 0], [0.6, 50, 0.4, 1.9, 0], [0.95, 56, 0.0, 1.65, 1], [1.1, 63, 0.3, 1.6, 1], [0.9, 54, 0.55, 1.7, 1]];
const R_TRIO = [[0.7, 48, 0.3, 1.8, 0], [1.15, 54, 0.0, 1.75, 1], [0.9, 60, 0.5, 1.65, 1]];
const R_SOLO = [[1.4, 50, 0.05, 1.9, 1]];

// Leaps in from the left, lands centre-screen and leaps off (pounce) or arcs across (colt).
function leapAcross(fx, m, art, glow, cls = 'leap', at = 950) {
  const layer = el(fx, 'scene-layer');
  const x = el(layer, 'pc-x', `<div class="pc-y"><div class="pc-r">${art}</div></div>`);
  cls.split(' ').forEach(c => x.classList.add(c));
  x.style.filter = `drop-shadow(0 0 1vmin ${glow})`;
  later(at, () => fx.classList.add('scene-shake'));
  return layer;
}
const CATS = {
  panther: { art: () => catRealSvg(), glow: 'rgba(0,133,202,.85)' },
  jaguar: { art: () => catRealSvg({ coat: ['#a8702a', '#d99a3e', '#e8b860'], belly: '#f2e2c0', spots: true, sheen: '#f0c878', eye: '#c7e64a' }), glow: 'rgba(0,103,120,.9)' },
  tiger: { art: () => catRealSvg({ coat: ['#c8601a', '#e07a26', '#f0a050'], belly: '#f6efe4', stripes: true, eye: '#e0b020', sheen: '#ffb070' }), glow: 'rgba(251,79,20,.85)' },
};
function catPounceReal(fx, m, kind) { const c = CATS[kind]; const layer = leapAcross(fx, m, c.art(), c.glow); clawMarks(layer, m.accent, 950); }
function catProwlReal(fx, m, kind) {
  const c = CATS[kind], layer = el(fx, 'scene-layer');
  el(layer, 'pr-shade');
  const w = el(layer, 'pr-walk', c.art());
  w.style.cssText += `--glow:${c.glow};--g:.62s;--phase:0s`;
  clawMarks(layer, m.accent, 1700);
}
// Bengals: the tiger springs up from the bottom of the screen, roars, and drops back.
function tigerSpring(fx, m) {
  const layer = el(fx, 'scene-layer');
  const t = el(layer, 'tg-spring', CATS.tiger.art());
  t.style.cssText += `--g:.4s;--phase:0s`;
  later(700, () => fx.classList.add('scene-shake'));
  clawMarks(layer, '#111', 800);
}
// Browns: a bulldog charges in, skids, and lunges at the camera.
function bulldogCharge(fx, m) {
  const layer = el(fx, 'scene-layer');
  const d = el(layer, 'bd-run', bulldogSvg());
  d.style.cssText += `--g:.3s;--phase:0s`;
  trail(layer, 1, 58, 0, 1.0, true, 5);
  later(1150, () => fx.classList.add('scene-shake'));
}
// Cowboys: a cowboy gallops across swinging a lasso.
function cowboyRide(fx, m) {
  herdReal(fx, () => horseRealSvg({ rider: { shirt: '#003594', jeans: '#26324a', skin: '#c68a62', hat: '#6a4a2a' }, coat: ['#6a3a1a', '#8a4e22', '#b07040'] }), [[1.2, 36, 0.05, 2.1, 1]], '.4s', 'rgba(134,147,151,.9)', false);
}
// Colts: a white colt leaps across in a big arc.
function coltLeap(fx, m) {
  leapAcross(fx, m, horseRealSvg({ coat: ['#c8ccd2', '#e6e8ec', '#ffffff'], mane: ['#b0b6be', '#d8dce2', '#9aa2ac'], leg: '#e0e3e8', socks: '#e0e3e8', blaze: false }), 'rgba(0,44,95,.9)', 'leap colt', 99999);
}

// ---------- one-of-a-kind scenes (replacing cheerleaders and fans) ----------
const CSS_OBJ = `
.snowfx{position:absolute;inset:0;z-index:3}
.flake{position:absolute;top:-4vh;width:var(--z);height:var(--z);border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,255,255,.6) 60%,rgba(255,255,255,0));animation:flake var(--t) linear var(--w) forwards}
@keyframes flake{to{transform:translate(var(--dx),110vh)}}
.snowbank{position:absolute;left:-5vw;right:-5vw;bottom:0;height:16vh;background:linear-gradient(#f4f8fc,#cfdbe8);border-radius:50% 50% 0 0/30% 30% 0 0;transform:translateY(100%);animation:rise-io 2.8s ease forwards;z-index:2;box-shadow:0 -1vh 3vh rgba(255,255,255,.5)}
@keyframes rise-io{0%{transform:translateY(100%)}15%,85%{transform:translateY(0)}100%{transform:translateY(100%)}}
.ch-roll{position:absolute;left:0;bottom:7vh;width:min(36vw,44vh);transform:translateX(-45vw);animation:ch-roll 2.6s cubic-bezier(.35,.1,.6,1) .05s forwards;z-index:4;filter:drop-shadow(0 0 1.2vmin rgba(255,182,18,.8)) drop-shadow(0 2vmin 1.4vmin rgba(0,0,0,.45))}
@keyframes ch-roll{0%{transform:translate(-45vw,0)}30%{transform:translate(10vw,-6vh)}40%{transform:translate(22vw,0)}52%{transform:translate(36vw,-3vh)}60%{transform:translate(46vw,0)}100%{transform:translate(130vw,0)}}
.ch-spin{animation:ch-spin 2.6s linear .05s forwards}
@keyframes ch-spin{to{transform:rotate(900deg)}}
.spray{position:absolute;width:1.4vmin;height:1.4vmin;border-radius:50%;background:#fff;animation:spray .8s ease-out forwards}
@keyframes spray{to{transform:translate(var(--dx),var(--dy));opacity:0}}
.dsmoke{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(10,10,12,.92),rgba(20,20,24,.7) 45%,rgba(20,20,24,0) 72%);animation:dsmoke 2.7s ease-out forwards;z-index:2}
@keyframes dsmoke{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}25%{opacity:1}100%{transform:translate(-50%,-50%) translate(var(--dx),var(--dy)) scale(1.6);opacity:0}}
.sword{position:absolute;top:56vh;width:min(58vw,100vh);z-index:5;filter:drop-shadow(0 0 1vmin rgba(165,172,175,.9))}
.sword.l{left:2vw;transform-origin:2% 50%;animation:sw-l 2.7s cubic-bezier(.5,0,.3,1) .05s forwards}
.sword.r{right:2vw;transform-origin:98% 50%;animation:sw-r 2.7s cubic-bezier(.5,0,.3,1) .05s forwards}
.sword.r .sc-svg{transform:scaleX(-1)}
@keyframes sw-l{0%{transform:translateX(-50vw) rotate(50deg);opacity:0}30%{transform:translateX(0) rotate(-24deg);opacity:1}34%{transform:rotate(-17deg)}40%,80%{transform:rotate(-20deg);opacity:1}100%{transform:rotate(-20deg);opacity:0}}
@keyframes sw-r{0%{transform:translateX(50vw) rotate(-50deg);opacity:0}30%{transform:translateX(0) rotate(24deg);opacity:1}34%{transform:rotate(17deg)}40%,80%{transform:rotate(20deg);opacity:1}100%{transform:rotate(20deg);opacity:0}}
.clash{position:absolute;left:50%;top:26vh;width:4vmin;height:4vmin;border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,255,255,.7) 30%,rgba(200,220,255,0) 70%);transform:translate(-50%,-50%);animation:clash .6s ease-out forwards;z-index:6}
@keyframes clash{to{width:70vmin;height:70vmin;opacity:0}}
.fog{position:absolute;left:-30vw;width:160vw;height:22vh;border-radius:50%;background:radial-gradient(ellipse,rgba(230,235,240,.85),rgba(210,215,225,.45) 50%,rgba(200,205,215,0) 72%);animation:fog 2.8s ease-in-out forwards;z-index:5}
@keyframes fog{0%{transform:translateX(0);opacity:0}20%{opacity:1}100%{transform:translateX(var(--dx));opacity:0}}
.ls-sail{position:absolute;left:0;bottom:8vh;width:max(52vw,40vh);transform:translateX(-50vw);animation:ls-sail 2.8s cubic-bezier(.3,.3,.6,1) .05s forwards;z-index:4;filter:drop-shadow(0 0 1.2vmin rgba(255,198,47,.7))}
@keyframes ls-sail{0%{transform:translateX(-50vw);opacity:.2}40%{transform:translateX(14vw);opacity:1}70%{transform:translateX(30vw)}100%{transform:translateX(120vw)}}
.ls-rock{animation:ship-rock 1.1s ease-in-out infinite alternate}
.oar{transform-box:view-box;animation:oar .7s ease-in-out infinite alternate}
@keyframes oar{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
.cannon{position:absolute;left:4vw;bottom:4vh;width:min(36vw,48vh);z-index:5;transform:translateY(120%);animation:rise-io 2.8s ease forwards;filter:drop-shadow(0 1.6vmin 1.2vmin rgba(0,0,0,.5))}
.cn-recoil{animation:cn-recoil .5s ease-out .55s 1}
@keyframes cn-recoil{30%{transform:translate(-6%,3%)}100%{transform:translate(0,0)}}
.muzzle{position:absolute;width:20vmin;height:20vmin;border-radius:50%;background:radial-gradient(circle,#fff 0%,#ffe27a 25%,#ff8a1e 50%,rgba(255,60,0,0) 72%);transform:translate(-50%,-50%) scale(.2);animation:muzzle .45s ease-out forwards;z-index:6}
@keyframes muzzle{40%{transform:translate(-50%,-50%) scale(1.3);opacity:1}100%{transform:translate(-50%,-50%) scale(1.8);opacity:0}}
.shell{position:absolute;width:1.6vmin;height:1.6vmin;border-radius:50%;background:#fff;box-shadow:0 0 2vmin #fff;animation:shell .5s ease-out forwards;z-index:6}
@keyframes shell{to{transform:translate(var(--dx),var(--dy));opacity:.3}}
.fw{position:absolute;width:var(--z);height:var(--z);border-radius:50%;background:var(--c);box-shadow:0 0 1.4vmin var(--c);animation:fw 1.3s cubic-bezier(.1,.7,.4,1) forwards;z-index:6}
@keyframes fw{0%{transform:translate(0,0) scale(1)}70%{opacity:1}100%{transform:translate(var(--dx),calc(var(--dy) + 8vh)) scale(.4);opacity:0}}
.boot{position:absolute;left:50%;top:0;width:min(52vw,70vh);transform:translate(-50%,-110%);animation:boot 2.7s cubic-bezier(.55,0,.4,1) .05s forwards;z-index:5;filter:drop-shadow(0 0 1.4vmin rgba(11,34,101,.9)) drop-shadow(0 3vmin 2vmin rgba(0,0,0,.6))}
@keyframes boot{0%{transform:translate(-50%,-110%)}22%{transform:translate(-50%,-90%)}32%{transform:translate(-50%,8vh)}36%{transform:translate(-50%,6vh) scaleY(.96)}70%{transform:translate(-50%,8vh)}100%{transform:translate(-50%,-120%)}}
.bshadow{position:absolute;left:50%;bottom:6vh;width:50vmin;height:9vmin;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.7),rgba(0,0,0,0) 70%);transform:translateX(-50%) scale(.2);animation:bshadow 2.7s ease .05s forwards;z-index:3}
@keyframes bshadow{30%{transform:translateX(-50%) scale(1.1)}70%{transform:translateX(-50%) scale(1.1)}100%{transform:translateX(-50%) scale(.2);opacity:0}}
.crack{position:absolute;left:50%;bottom:4vh;width:min(70vw,90vh);transform:translateX(-50%);opacity:0;animation:fade-io 1.8s ease .85s forwards;z-index:2}
.bead{position:absolute;top:-30vh;width:var(--w);animation:bead var(--t) cubic-bezier(.4,0,.8,.8) var(--d) forwards;z-index:4;filter:drop-shadow(0 0 .8vmin rgba(255,215,100,.8))}
@keyframes bead{0%{transform:translate(0,0) rotate(var(--r0))}100%{transform:translate(var(--dx),140vh) rotate(var(--r1))}}
.heat{position:absolute;inset:0;background:radial-gradient(ellipse at 40% 90%,rgba(255,120,20,.55),rgba(255,80,0,.15) 45%,rgba(0,0,0,0) 70%);opacity:0;animation:fade-io 2.8s ease forwards;z-index:1}
.ladle{position:absolute;left:12vw;top:2vh;width:min(26vw,34vh);transform-origin:70% 60%;transform:translateY(-120%) rotate(0);animation:ladle 2.8s ease .05s forwards;z-index:5;filter:drop-shadow(0 0 1.2vmin rgba(255,140,30,.8))}
@keyframes ladle{0%{transform:translateY(-120%) rotate(0)}18%{transform:translateY(0) rotate(0)}32%,78%{transform:translateY(0) rotate(38deg)}100%{transform:translateY(-130%) rotate(0)}}
.pour{position:absolute;left:calc(12vw + min(24vw,31vh));top:20vh;width:4.6vmin;height:0;border-radius:2vmin;background:linear-gradient(90deg,#ff6a00,#ffe27a 40%,#fff6c8 50%,#ffe27a 60%,#ff6a00);box-shadow:0 0 3vmin #ff8a1e,0 0 6vmin rgba(255,120,0,.7);animation:pour 2.8s ease .05s forwards;z-index:4}
@keyframes pour{0%,30%{height:0;opacity:1}42%{height:66vh}78%{height:66vh;top:20vh;opacity:1}90%{height:0;top:86vh;opacity:1}100%{height:0;top:86vh;opacity:0}}
.pool{position:absolute;left:calc(12vw + min(24vw,31vh) - 14vmin);bottom:6vh;width:32vmin;height:7vmin;border-radius:50%;background:radial-gradient(ellipse,#fff6c8,#ffb020 35%,#ff5a00 60%,rgba(255,60,0,0) 75%);transform:scale(0);animation:pool 2.8s ease .05s forwards;z-index:4}
@keyframes pool{0%,38%{transform:scale(0)}55%,82%{transform:scale(1)}100%{transform:scale(.6);opacity:0}}
.ember{position:absolute;width:var(--z);height:var(--z);border-radius:50%;background:#ffe27a;box-shadow:0 0 1vmin #ff8a1e;animation:ember var(--t) cubic-bezier(.2,.7,.5,1) forwards;z-index:6}
@keyframes ember{0%{transform:translate(0,0)}60%{opacity:1}100%{transform:translate(var(--dx),calc(var(--dy) + 14vh));opacity:0}}
.rock{position:absolute;right:-4vw;bottom:-2vh;width:min(54vw,70vh);z-index:3;transform:translateY(110%);animation:rise-io 2.8s ease forwards}
.pick{position:absolute;right:16vw;bottom:24vh;width:min(32vw,44vh);transform-origin:88% 88%;z-index:5;transform:rotate(-70deg);opacity:0;animation:pick 2.8s cubic-bezier(.6,0,.4,1) .05s forwards;filter:drop-shadow(0 0 1vmin rgba(179,153,93,.9)) drop-shadow(0 1.6vmin 1.2vmin rgba(0,0,0,.5))}
@keyframes pick{0%{transform:rotate(-70deg);opacity:0}12%{opacity:1}26%{transform:rotate(-70deg)}36%{transform:rotate(12deg)}50%{transform:rotate(-60deg)}62%{transform:rotate(12deg)}88%{transform:rotate(10deg);opacity:1}100%{transform:rotate(10deg);opacity:0}}
.nugget{position:absolute;width:var(--z);animation:nugget 1.2s cubic-bezier(.2,.7,.5,1) forwards;z-index:6;filter:drop-shadow(0 0 1.4vmin rgba(255,210,80,.95))}
@keyframes nugget{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}
.gauntlet{position:absolute;left:-6vw;bottom:-4vh;width:min(44vw,60vh);transform-origin:10% 95%;transform:translate(-60%,30%) rotate(30deg);animation:gauntlet 2.8s cubic-bezier(.5,0,.3,1) .05s forwards;z-index:5;filter:drop-shadow(0 0 1.4vmin rgba(75,146,219,.9))}
@keyframes gauntlet{0%{transform:translate(-60%,30%) rotate(30deg)}28%{transform:translate(0,0) rotate(28deg)}40%{transform:translate(0,0) rotate(-26deg)}70%{transform:translate(0,0) rotate(-30deg)}100%{transform:translate(-70%,40%) rotate(10deg)}}
.fireball{position:absolute;left:22vw;top:44vh;width:16vmin;height:16vmin;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fff,#ffe27a 25%,#ff8a1e 50%,#c8102e 70%,rgba(200,16,46,0) 74%);box-shadow:0 0 6vmin #ff6a00;transform:scale(.2);opacity:0;animation:fireball 1.6s cubic-bezier(.4,0,.7,1) 1.05s forwards;z-index:6}
@keyframes fireball{0%{transform:translate(0,0) scale(.3);opacity:1}60%{transform:translate(48vw,-14vh) scale(1.3);opacity:1}80%{transform:translate(60vw,-6vh) scale(3.4);opacity:.8}100%{transform:translate(64vw,-4vh) scale(5);opacity:0}}
.flame{position:absolute;width:var(--z);height:var(--z);border-radius:50%;background:radial-gradient(circle,#ffe27a,#ff6a00 50%,rgba(200,16,46,0) 72%);animation:flame .7s ease-out forwards;z-index:5}
@keyframes flame{to{transform:translate(-4vw,-3vh) scale(.2);opacity:0}}
.night{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,10,.25),rgba(0,0,10,.75));opacity:0;animation:fade-io 2.9s ease forwards;z-index:1}
.heli{position:absolute;left:0;top:6vh;width:min(48vw,62vh);transform:translateX(-45vw);animation:heli 2.8s cubic-bezier(.3,.2,.6,1) .05s forwards;z-index:5;filter:drop-shadow(0 0 1.2vmin rgba(255,182,18,.7))}
@keyframes heli{0%{transform:translateX(-45vw) rotate(6deg)}45%{transform:translateX(30vw) rotate(4deg)}65%{transform:translateX(38vw) rotate(-2deg)}100%{transform:translateX(125vw) rotate(8deg)}}
.rotor{transform-box:view-box;transform-origin:150px 22px;animation:rotor .09s linear infinite}
@keyframes rotor{0%{transform:scaleX(1)}50%{transform:scaleX(.15)}100%{transform:scaleX(1)}}
.trotor{transform-box:view-box;transform-origin:30px 56px;animation:trotor .07s linear infinite}
@keyframes trotor{to{transform:rotate(360deg)}}
.beam{position:absolute;left:50%;top:14vh;width:60vmin;height:90vh;transform-origin:50% 0;background:linear-gradient(rgba(255,250,220,.75),rgba(255,250,220,.08));clip-path:polygon(46% 0,54% 0,100% 100%,0 100%);filter:blur(.6vmin);opacity:0;animation:beam 2.8s ease .05s forwards;z-index:4}
@keyframes beam{0%{opacity:0;transform:translateX(-90vw) rotate(30deg)}35%{opacity:1;transform:translateX(-30vw) rotate(18deg)}65%{opacity:1;transform:translateX(-10vw) rotate(-24deg)}100%{opacity:0;transform:translateX(40vw) rotate(-10deg)}}
`;

function cheeseWheelSvg() {
  const id = 'cz' + ++uid;
  let holes = '';
  for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 20 + (i % 4) * 14; holes += `<ellipse cx="${(100 + Math.cos(a) * r).toFixed(1)}" cy="${(100 + Math.sin(a) * r).toFixed(1)}" rx="${(5 + (i % 3) * 2.5).toFixed(1)}" ry="${(4 + (i % 3) * 2).toFixed(1)}" fill="url(#${id}h)"/>`; }
  return `<svg class="sc-svg" viewBox="0 0 200 200"><defs>
    <radialGradient id="${id}" cx=".4" cy=".35"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".7" stop-color="#ffc83a"/><stop offset="1" stop-color="#e09a10"/></radialGradient>
    <radialGradient id="${id}h" cx=".6" cy=".6"><stop offset="0" stop-color="#f0b020"/><stop offset="1" stop-color="#b87a08"/></radialGradient></defs>
    <circle cx="100" cy="100" r="96" fill="#c27a10"/><circle cx="100" cy="100" r="88" fill="url(#${id})"/>${holes}
    <path d="M100 100 L188 80 A88 88 0 0 1 176 146 Z" fill="#f6d36a" stroke="#c27a10" stroke-width="2"/>
    <circle cx="100" cy="100" r="88" fill="none" stroke="#fff3c4" stroke-width="2" opacity=".5"/></svg>`;
}
function snowScene(layer) {
  const s = el(layer, 'snowfx');
  for (let i = 0; i < 70; i++) { const f = el(s, 'flake'); f.style.cssText = `left:${rand(-5, 105)}vw;--z:${rand(0.6, 1.8)}vmin;--t:${rand(1.6, 3)}s;--w:${rand(0, 1.2)}s;--dx:${rand(-12, 6)}vw`; }
}
function cheeseRoll(fx, m) {
  const layer = el(fx, 'scene-layer');
  snowScene(layer); el(layer, 'snowbank');
  el(layer, 'ch-roll', `<div class="ch-spin">${cheeseWheelSvg()}</div>`);
  [0.4, 0.62, 0.8, 1.05, 1.3].forEach((t) => later(t * 1000, () => {
    const x = -45 + (t / 2.6) * 175 + 14;
    for (let i = 0; i < 10; i++) { const p = el(layer, 'spray'); p.style.cssText = `left:${x}vw;bottom:8vh;z-index:5;--dx:${rand(-10, -2)}vw;--dy:${rand(-14, -4)}vh`; }
  }));
}

function swordSvg() {
  const id = 'sd' + ++uid;
  return `<svg class="sc-svg" viewBox="0 0 300 40"><defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#c0c6cc"/><stop offset=".55" stop-color="#7a828a"/><stop offset="1" stop-color="#d8dde2"/></linearGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e0c8"/><stop offset=".5" stop-color="#9a8a5a"/><stop offset="1" stop-color="#5a4a2a"/></linearGradient></defs>
    <rect x="4" y="15" width="40" height="10" rx="4" fill="#2a1a10"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${8 + i * 5} 15 L${11 + i * 5} 25" stroke="#4a3020" stroke-width="1.6"/>`).join('')}
    <circle cx="4" cy="20" r="6" fill="url(#${id}g)"/>
    <rect x="44" y="4" width="8" height="32" rx="3" fill="url(#${id}g)"/>
    <path d="M52 14 L280 17 L298 20 L280 23 L52 26 Z" fill="url(#${id})" stroke="#5a626a" stroke-width=".8"/>
    <path d="M56 20 L270 20" stroke="#8a929a" stroke-width="1.2"/></svg>`;
}
function swordClash(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  for (let i = 0; i < 14; i++) later(i * 60, () => { const s = el(layer, 'dsmoke'); const z = rand(30, 60); s.style.cssText = `left:${rand(10, 90)}vw;top:${rand(20, 80)}vh;width:${z}vmin;height:${z}vmin;--dx:${rand(-10, 10)}vw;--dy:${rand(-10, 4)}vh`; });
  el(layer, 'sword l', swordSvg()); el(layer, 'sword r', swordSvg());
  later(880, () => {
    el(layer, 'clash');
    for (let i = 0; i < 26; i++) { const s = el(layer, 'spark'); const a = rand(0, Math.PI * 2), d = rand(8, 30); s.style.cssText = `left:50vw;top:26vh;z-index:7;--c:${pick(['#fff', '#ffe27a', '#A5ACAF'])};--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin`; }
    fx.classList.add('scene-shake');
    sfx && sfx.tone(2400, 0.5, 'triangle', 0.08, 0, 1800);
  });
}

function longshipSvg() {
  const id = 'lsh' + ++uid;
  let shields = '', oars = '';
  for (let i = 0; i < 9; i++) { const x = 70 + i * 18; shields += `<circle cx="${x}" cy="96" r="8" fill="${i % 2 ? '#FFC62F' : '#4F2683'}" stroke="#2a1a0a" stroke-width="1.4"/><circle cx="${x}" cy="96" r="2.4" fill="#c0c0c0"/>`; oars += `<g class="oar" style="transform-origin:${x}px 104px;animation-delay:${-i * 0.04}s"><path d="M${x} 104 L${x - 18} 140" stroke="#6a4a2a" stroke-width="2.4"/><path d="M${x - 18} 140 L${x - 22} 150" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/></g>`; }
  let stripes = '';
  for (let i = 0; i < 6; i++) stripes += `<rect x="${100 + i * 15}" y="14" width="15" height="70" fill="${i % 2 ? '#FFC62F' : '#4F2683'}"/>`;
  return `<svg class="sc-svg" viewBox="0 0 300 160"><defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2a"/><stop offset="1" stop-color="#3a220e"/></linearGradient>
    <clipPath id="${id}c"><path d="M100 14 C130 10 160 10 190 14 L196 84 L94 84 Z"/></clipPath></defs>
    ${oars}
    <rect x="143" y="4" width="4" height="96" fill="#4a3018"/>
    <g clip-path="url(#${id}c)">${stripes}<path d="M100 14 L196 84" stroke="#000" opacity=".12" stroke-width="30"/></g>
    <path d="M100 14 C130 10 160 10 190 14 L196 84 L94 84 Z" fill="none" stroke="#2a1a0a" stroke-width="1.4"/>
    <path d="M30 70 C40 96 60 112 100 116 L210 116 C246 112 264 98 274 72 C266 92 250 100 220 102 L80 102 C56 100 40 90 30 70 Z" fill="url(#${id})" stroke="#1a0e04" stroke-width="1.6"/>
    ${[0, 1, 2].map((k) => `<path d="M${44 + k * 4} ${84 + k * 6} C70 ${100 + k * 4} 120 ${104 + k * 3} 210 ${104 + k * 3} C244 ${102 + k * 3} 258 ${94 + k * 4} ${264 - k * 4} ${84 + k * 5}" stroke="#2a1608" stroke-width="1.2" fill="none" opacity=".7"/>`).join('')}
    ${shields}
    <path d="M274 72 C282 56 284 40 276 28 C272 22 280 16 288 20 C296 24 296 34 290 38 C286 34 282 34 282 40 C286 52 284 64 274 80 Z" fill="url(#${id})" stroke="#1a0e04" stroke-width="1.4"/>
    <circle cx="287" cy="25" r="1.6" fill="#FFC62F"/>
    <path d="M30 70 C24 56 22 44 28 36 C30 46 32 56 38 66 Z" fill="url(#${id})" stroke="#1a0e04" stroke-width="1.2"/></svg>`;
}
function longship(fx, m) {
  const layer = el(fx, 'scene-layer');
  const water = el(layer, 'water'); water.style.zIndex = 6;
  el(water, 'wave back', waveSvg('#3a4a62', '#141c2a')); el(water, 'wave', waveSvg('#4a5a74', '#1a2436'));
  el(layer, 'ls-sail', `<div class="ls-rock">${longshipSvg()}</div>`);
  for (let i = 0; i < 5; i++) { const f = el(layer, 'fog'); f.style.cssText = `top:${30 + i * 11}vh;--dx:${rand(20, 40)}vw;animation-delay:${i * 0.08}s`; }
}

function cannonSvg() {
  const id = 'cn' + ++uid;
  return `<svg class="sc-svg" viewBox="0 0 260 160"><defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b46a"/><stop offset=".4" stop-color="#b07a2a"/><stop offset="1" stop-color="#5a3a10"/></linearGradient></defs>
    <g class="cn-recoil"><g transform="rotate(-28 100 100)">
      <path d="M40 82 C40 74 50 70 60 70 L230 78 L234 76 L240 76 L240 104 L234 104 L230 102 L60 110 C50 110 40 106 40 98 Z" fill="url(#${id})" stroke="#3a240a" stroke-width="1.6"/>
      <rect x="100" y="72" width="8" height="36" fill="#8a5a1a"/><rect x="170" y="75" width="6" height="30" fill="#8a5a1a"/>
      <circle cx="36" cy="90" r="8" fill="url(#${id})"/></g></g>
    <path d="M50 150 L70 96 L150 96 L176 150 Z" fill="#5a3a1e" stroke="#2a1a0a" stroke-width="1.6"/>
    <circle cx="74" cy="138" r="20" fill="#3a2410" stroke="#1a0e04" stroke-width="2"/><circle cx="74" cy="138" r="5" fill="#8a8a8a"/>
    <circle cx="154" cy="138" r="20" fill="#3a2410" stroke="#1a0e04" stroke-width="2"/><circle cx="154" cy="138" r="5" fill="#8a8a8a"/>
    ${[0, 1, 2, 3].map((k) => `<path d="M74 138 L${74 + Math.cos(k * 0.785) * 18} ${138 + Math.sin(k * 0.785) * 18} M74 138 L${74 - Math.cos(k * 0.785) * 18} ${138 - Math.sin(k * 0.785) * 18}" stroke="#1a0e04" stroke-width="2"/>`).join('')}</svg>`;
}
function cannonFireworks(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  const c = el(layer, 'cannon', cannonSvg());
  later(600, () => {
    const r = c.getBoundingClientRect();
    const mx = ((r.left + r.width * 0.86) / innerWidth) * 100, my = ((r.top + r.height * 0.06) / innerHeight) * 100;
    const mz = el(layer, 'muzzle'); mz.style.cssText = `left:${mx}vw;top:${my}vh`;
    for (let i = 0; i < 8; i++) { const p = el(layer, 'smoke'); p.style.cssText = `left:${mx + rand(-2, 2)}vw;top:${my + rand(-2, 2)}vh;z-index:6`; }
    const sh = el(layer, 'shell'); sh.style.cssText = `left:${mx}vw;top:${my}vh;--dx:${40 - mx}vw;--dy:${-my + 22}vh`;
    fx.classList.add('scene-shake');
    sfx && sfx.boom(0, 0.3);
  });
  [[52, 22, 1050], [72, 30, 1350], [34, 26, 1600], [62, 16, 1900], [44, 34, 2150]].forEach(([x, y, t], k) => later(t, () => {
    const cols = [['#C8102E', '#fff'], ['#fff', '#2a5ad8'], ['#2a5ad8', '#C8102E']][k % 3];
    for (let i = 0; i < 34; i++) { const a = (i / 34) * Math.PI * 2, d = rand(12, 22); const p = el(layer, 'fw'); p.style.cssText = `left:${x}vw;top:${y}vh;--z:${rand(0.8, 1.4)}vmin;--c:${cols[i % 2]};--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin`; }
    sfx && sfx.noise(0.25, 0.08, 0, 3000);
  }));
}

function bootSvg() {
  const id = 'bt' + ++uid;
  return `<svg class="sc-svg" viewBox="0 0 260 300"><defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2414"/><stop offset=".4" stop-color="#6a4224"/><stop offset=".7" stop-color="#8a5a32"/><stop offset="1" stop-color="#4a2c16"/></linearGradient></defs>
    <path d="M70 0 L170 0 L176 170 C200 180 236 196 248 222 C254 236 252 252 240 256 L40 256 C30 256 26 246 28 230 L56 170 Z" fill="url(#${id})" stroke="#1a0e06" stroke-width="2.4"/>
    <path d="M60 162 C100 172 150 172 178 162" stroke="#2a180a" stroke-width="3" fill="none"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M92 ${30 + i * 18} L150 ${40 + i * 18} M150 ${30 + i * 18} L92 ${40 + i * 18}" stroke="#e8dcc0" stroke-width="2.4"/>`).join('')}
    <path d="M28 240 L250 240 L248 256 C246 266 236 270 220 270 L44 270 C32 270 26 262 28 250 Z" fill="#1a120c"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${36 + i * 21}" y="270" width="12" height="10" fill="#120c08"/>`).join('')}
    <path d="M110 190 C140 186 190 196 220 216" stroke="#a8784a" stroke-width="3" fill="none" opacity=".6"/>
    <rect x="66" y="0" width="108" height="14" fill="#0B2265"/><rect x="66" y="14" width="108" height="5" fill="#A71930"/></svg>`;
}
function crackSvg() {
  return `<svg class="sc-svg" viewBox="0 0 400 60"><path d="M200 30 L160 22 L120 34 L70 26 L20 40 M200 30 L240 20 L290 36 L340 24 L390 38 M160 22 L150 4 M240 20 L256 6 M120 34 L110 52 M290 36 L300 54" stroke="#111" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>`;
}
function bootStomp(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'bshadow'); el(layer, 'crack', crackSvg()); el(layer, 'boot', bootSvg());
  later(920, () => {
    fx.classList.add('scene-shake');
    for (let i = 0; i < 12; i++) { const d = el(layer, 'dust2'); const z = rand(14, 24); d.style.cssText = `left:${50 + rand(-28, 24)}vw;top:${rand(74, 84)}vh;width:${z}vmin;height:${z * 0.6}vmin;z-index:4`; }
    sfx && sfx.boom(0, 0.35);
  });
}

function beadsSvg(c) {
  let s = '';
  for (let i = 0; i < 30; i++) { const t = i / 29, a = t * Math.PI * 1.7; const x = 50 + Math.sin(a) * 34, y = 6 + t * 150; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="url(#bd${c})"/>`; }
  return `<svg class="sc-svg" viewBox="0 0 100 170"><defs><radialGradient id="bd${c}" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${['#ffe9a0', '#9a9a9a', '#f4f4f4'][c]}"/><stop offset="1" stop-color="${['#a8801e', '#101010', '#a0a0a0'][c]}"/></radialGradient></defs>${s}</svg>`;
}
function beadsRain(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  for (let i = 0; i < 26; i++) later(rand(0, 1400), () => {
    const b = el(layer, 'bead', beadsSvg(i % 5 === 0 ? 1 : i % 7 === 0 ? 2 : 0));
    b.style.cssText = `left:${rand(0, 95)}vw;--w:${rand(13, 22)}vmin;--t:${rand(1.4, 2.2)}s;--d:0s;--dx:${rand(-8, 8)}vw;--r0:${rand(-40, 40)}deg;--r1:${rand(-200, 200)}deg`;
  });
  for (let i = 0; i < 10; i++) later(300 + i * 150, () => sfx && sfx.tone(rand(2000, 3200), 0.05, 'triangle', 0.03, 0, 2600));
}

function ladleSvg() {
  return `<svg class="sc-svg" viewBox="0 0 200 160"><defs><linearGradient id="ld${uid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2a2e"/><stop offset=".5" stop-color="#6a6a72"/><stop offset="1" stop-color="#1a1a1e"/></linearGradient></defs>
    <path d="M60 30 L190 30 L176 140 C170 152 80 152 74 140 Z" fill="url(#ld${uid})" stroke="#0a0a0c" stroke-width="2"/>
    <ellipse cx="125" cy="30" rx="65" ry="10" fill="#3a3a40" stroke="#0a0a0c" stroke-width="2"/><ellipse cx="125" cy="31" rx="58" ry="7" fill="#ffb020"/><ellipse cx="125" cy="31" rx="40" ry="4" fill="#fff3c0"/>
    <path d="M190 30 L200 24 L198 36 Z" fill="#4a4a50"/>
    <path d="M60 80 L0 70 L0 86 L60 96 Z" fill="#3a3a40" stroke="#0a0a0c" stroke-width="1.6"/></svg>`;
}
function steelPour(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'heat'); el(layer, 'ladle', ladleSvg()); el(layer, 'pour'); el(layer, 'pool');
  for (let i = 0; i < 40; i++) later(1150 + rand(0, 1100), () => {
    const e = el(layer, 'ember'); const a = -Math.PI / 2 + rand(-1.2, 1.2), d = rand(10, 34);
    e.style.cssText = `left:calc(12vw + min(24vw,31vh) + 2vmin);top:86vh;--z:${rand(0.5, 1.2)}vmin;--t:${rand(0.7, 1.3)}s;--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin`;
  });
  sfx && sfx.noise(1.6, 0.06, 1.1, 1800);
}

function pickSvg() {
  return `<svg class="sc-svg" viewBox="0 0 200 200"><defs><linearGradient id="pk${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8ecf0"/><stop offset=".5" stop-color="#8a9298"/><stop offset="1" stop-color="#4a5258"/></linearGradient></defs>
    <path d="M176 176 L40 40" stroke="#7a4a22" stroke-width="10" stroke-linecap="round"/><path d="M176 176 L40 40" stroke="#a86a32" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M6 70 C20 40 40 22 70 8 L76 16 C50 30 34 46 22 74 Z" fill="url(#pk${uid})" stroke="#2a3036" stroke-width="1.6"/>
    <path d="M32 46 L52 26 L60 34 L40 54 Z" fill="#5a6268" stroke="#2a3036" stroke-width="1.4"/></svg>`;
}
function rockSvg() {
  const id = 'rk' + ++uid;
  let veins = '';
  for (let i = 0; i < 9; i++) veins += `<path d="M${40 + i * 30} ${60 + (i % 3) * 30} l${rand(10, 24).toFixed(0)} ${rand(-8, 8).toFixed(0)} l${rand(6, 14).toFixed(0)} ${rand(4, 12).toFixed(0)}" stroke="#ffd24a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`;
  return `<svg class="sc-svg" viewBox="0 0 320 200"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a6460"/><stop offset=".5" stop-color="#3e3a36"/><stop offset="1" stop-color="#1e1c1a"/></linearGradient></defs>
    <path d="M0 200 L10 110 L50 70 L90 80 L120 40 L170 30 L210 60 L260 50 L300 90 L320 200 Z" fill="url(#${id})" stroke="#141210" stroke-width="2"/>
    <path d="M50 70 L80 130 L120 40 M170 30 L190 120 L260 50 M80 130 L190 120" stroke="#141210" stroke-width="1.4" fill="none" opacity=".6"/>${veins}</svg>`;
}
function nuggetSvg() { return `<svg class="sc-svg" viewBox="0 0 40 34"><path d="M6 20 L12 6 L26 3 L37 14 L32 28 L14 31 Z" fill="#f6c83a" stroke="#a8801e" stroke-width="1.6"/><path d="M12 8 L22 6 L18 16 Z" fill="#fff3b0" opacity=".85"/></svg>`; }
function pickGold(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'rock', rockSvg()); el(layer, 'pick', pickSvg());
  [1050, 1780].forEach((t) => later(t, () => {
    const x = 66, y = 70;
    for (let i = 0; i < 14; i++) { const s = el(layer, 'spark'); const a = -Math.PI / 2 + rand(-1.4, 1.4), d = rand(8, 22); s.style.cssText = `left:${x}vw;top:${y}vh;z-index:7;--c:${pick(['#fff', '#ffe27a'])};--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin`; }
    for (let i = 0; i < 7; i++) { const n = el(layer, 'nugget', nuggetSvg()); const a = -Math.PI / 2 + rand(-1.1, 0.6), d = rand(16, 36); n.style.cssText = `left:${x}vw;top:${y}vh;--z:${rand(3, 6)}vmin;--dx:${Math.cos(a) * d}vmin;--dy:${Math.sin(a) * d}vmin;--r:${rand(-200, 200)}deg`; }
    fx.classList.add('scene-shake');
    sfx && sfx.tone(1800, 0.3, 'triangle', 0.07, 0, 1400);
  }));
}

function gauntletSvg() {
  const id = 'gt' + ++uid;
  return `<svg class="sc-svg" viewBox="0 0 300 200"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef4"/><stop offset=".45" stop-color="#8a96a2"/><stop offset="1" stop-color="#3a4450"/></linearGradient></defs>
    <path d="M0 150 L170 100 L182 140 L10 196 Z" fill="url(#${id})" stroke="#1a2028" stroke-width="2"/>
    ${[0, 1, 2, 3].map((k) => `<path d="M${30 + k * 38} ${142 - k * 11} L${40 + k * 38} ${182 - k * 11}" stroke="#1a2028" stroke-width="1.6"/>`).join('')}
    <path d="M60 130 L140 106" stroke="#4B92DB" stroke-width="4"/><path d="M70 160 L150 136" stroke="#C8102E" stroke-width="3"/>
    <path d="M166 90 C190 74 222 74 240 88 C256 100 258 124 244 138 C228 152 196 154 180 142 Z" fill="url(#${id})" stroke="#1a2028" stroke-width="2"/>
    ${[0, 1, 2, 3].map((k) => `<path d="M${222 + k * 4} ${80 + k * 14} C${248 + k * 2} ${78 + k * 14} ${262} ${88 + k * 14} ${256 - k * 2} ${100 + k * 14}" stroke="#1a2028" stroke-width="1.6" fill="none"/>`).join('')}
    <path d="M180 98 C176 86 188 78 198 84" stroke="#1a2028" stroke-width="1.6" fill="none"/></svg>`;
}
function titanThrow(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'gauntlet', gauntletSvg());
  const fb = el(layer, 'fireball');
  for (let i = 0; i < 18; i++) later(1100 + i * 50, () => {
    const r = fb.getBoundingClientRect();
    const f = el(layer, 'flame'); const z = rand(6, 12);
    f.style.cssText = `left:${((r.left + r.width / 2) / innerWidth) * 100 - 3}vw;top:${((r.top + r.height / 2) / innerHeight) * 100 - 3}vh;--z:${z}vmin`;
  });
  later(2050, () => { fx.classList.add('scene-shake'); sfx && sfx.boom(0, 0.3); });
  sfx && sfx.whoosh(1.0, 0.16);
}

function heliSvg() {
  const id = 'hl' + ++uid;
  return `<svg class="sc-svg" viewBox="0 0 300 110"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2a2a"/><stop offset=".5" stop-color="#3a1414"/><stop offset="1" stop-color="#1a0808"/></linearGradient></defs>
    <path d="M20 50 L130 46 L130 62 L24 60 Z" fill="url(#${id})"/><path d="M14 36 L28 36 L34 58 L22 60 Z" fill="url(#${id})"/>
    <g class="trotor"><path d="M30 40 L30 72 M14 56 L46 56" stroke="#222" stroke-width="2.4"/></g>
    <path d="M120 40 C130 30 200 26 230 34 C254 40 270 56 270 70 C270 82 256 88 236 88 L140 88 C124 88 116 74 116 60 Z" fill="url(#${id})" stroke="#0a0404" stroke-width="1.6"/>
    <path d="M220 38 C242 42 258 54 262 66 L224 66 Z" fill="#9ac4e0" opacity=".85" stroke="#0a0404" stroke-width="1.2"/>
    <path d="M150 50 L196 48 L196 70 L150 70 Z" fill="#2a0e0e" stroke="#0a0404" stroke-width="1"/>
    <path d="M140 96 L250 96 M160 88 L156 96 M230 88 L234 96" stroke="#222" stroke-width="3"/>
    <rect x="146" y="20" width="10" height="16" fill="#2a2a2a"/>
    <g class="rotor"><path d="M10 22 L290 22" stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"/></g>
    <circle cx="246" cy="86" r="6" fill="#fff8d0"/><path d="M130 52 L196 52" stroke="#FFB612" stroke-width="3"/></svg>`;
}
function heliSearch(fx, m, sfx) {
  const layer = el(fx, 'scene-layer');
  el(layer, 'night'); el(layer, 'beam'); el(layer, 'heli', heliSvg());
  sfx && (() => { for (let i = 0; i < 22; i++) sfx.noise(0.05, 0.08, i * 0.11, 400); })();
}

const HERD_BIG = [[0.60, 48, 0.00, 1.75, 0], [0.66, 52, 0.24, 1.70, 0], [0.62, 46, 0.42, 1.80, 0], [0.92, 58, 0.08, 1.55, 1], [1.05, 64, 0.32, 1.50, 1], [0.88, 56, 0.54, 1.55, 1], [1.18, 68, 0.64, 1.45, 1]];
const SOLO = [[1.25, 52, 0.05, 1.9, 1]];
const TRIO = [[0.75, 50, 0.3, 1.7, 0], [1.2, 58, 0.0, 1.8, 1], [0.85, 64, 0.55, 1.6, 1]];

const rbird_ = (kind, sound = 'eagle') => ({ run: (fx, m) => birdReal(fx, m, kind), sound: SOUNDS[sound] });
const bird_ = (kind, sound = 'eagle') => ({ run: (fx, m) => bird(fx, m, kind), sound: SOUNDS[sound] });
const cheer_ = (code) => ({ run: (fx, m) => cheerSquad(fx, m, CHEER[code]), sound: SOUNDS.cheer });
const fans_ = (code) => ({ run: (fx, m) => fansInStands(fx, m, FANS[code]), sound: SOUNDS.crowd });

export const SCENES = {
  // birds flying across
  PHI: rbird_('eagle'), BAL: rbird_('raven', 'caw'), ATL: rbird_('falcon'), ARI: rbird_('cardinal', 'chirp'), SEA: rbird_('seahawk'),
  // animals running or stampeding
  BUF: { run: stampedeReal, sound: SOUNDS.stampede },
  LAR: { run: (fx, m) => herdReal(fx, () => ramRealSvg(), R_HERD, '.4s', 'rgba(255,163,0,.8)'), sound: SOUNDS.stampede },
  DEN: { run: (fx, m) => herdReal(fx, () => horseRealSvg(), R_TRIO, '.38s', 'rgba(251,79,20,.85)'), sound: SOUNDS.gallop },
  DET: { run: lionReal, sound: SOUNDS.roar },
  CHI: { run: (fx, m) => herdReal(fx, () => bearRealSvg(), R_SOLO, '.5s', 'rgba(200,56,3,.9)'), sound: SOUNDS.roar },
  // big cats
  CAR: { run: (fx, m) => catPounceReal(fx, m, 'panther'), sound: SOUNDS.roar },
  JAX: { run: (fx, m) => catProwlReal(fx, m, 'jaguar'), sound: SOUNDS.growl },
  CIN: { run: tigerSpring, sound: SOUNDS.roar },
  CLE: { run: bulldogCharge, sound: SOUNDS.growl },
  DAL: { run: cowboyRide, sound: SOUNDS.gallop },
  HOU: { run: (fx, m) => herdReal(fx, () => longhornSvg(), R_SOLO, '.44s', 'rgba(167,25,48,.85)'), sound: SOUNDS.stampede },
  IND: { run: coltLeap, sound: SOUNDS.gallop },
  // cheerleaders
  NE: { run: cannonFireworks, sound: SOUNDS.arrow }, NO: { run: beadsRain, sound: SOUNDS.cheer }, SF: { run: pickGold, sound: SOUNDS.stampede }, TEN: { run: titanThrow, sound: SOUNDS.roar },
  // fans in the stands
  GB: { run: cheeseRoll, sound: SOUNDS.crowd }, LV: { run: swordClash, sound: SOUNDS.growl }, MIN: { run: longship, sound: SOUNDS.ship }, NYG: { run: bootStomp, sound: SOUNDS.stampede }, PIT: { run: steelPour, sound: SOUNDS.thunder }, WAS: { run: heliSearch, sound: SOUNDS.jet },
  // one of a kind
  MIA: { run: dolphins, sound: SOUNDS.dolphins },
  KC: { run: chiefsArrow, sound: SOUNDS.arrow },
  LAC: { run: lightning, sound: SOUNDS.thunder },
  NYJ: { run: jetFlyby, sound: SOUNDS.jet },
  TB: { run: pirateShip, sound: SOUNDS.ship },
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
