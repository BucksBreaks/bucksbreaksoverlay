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
const HERD_BIG = [[0.60, 48, 0.00, 1.75, 0], [0.66, 52, 0.24, 1.70, 0], [0.62, 46, 0.42, 1.80, 0], [0.92, 58, 0.08, 1.55, 1], [1.05, 64, 0.32, 1.50, 1], [0.88, 56, 0.54, 1.55, 1], [1.18, 68, 0.64, 1.45, 1]];
const SOLO = [[1.25, 52, 0.05, 1.9, 1]];
const TRIO = [[0.75, 50, 0.3, 1.7, 0], [1.2, 58, 0.0, 1.8, 1], [0.85, 64, 0.55, 1.6, 1]];

const bird_ = (kind, sound = 'eagle') => ({ run: (fx, m) => bird(fx, m, kind), sound: SOUNDS[sound] });
const cheer_ = (code) => ({ run: (fx, m) => cheerSquad(fx, m, CHEER[code]), sound: SOUNDS.cheer });
const fans_ = (code) => ({ run: (fx, m) => fansInStands(fx, m, FANS[code]), sound: SOUNDS.crowd });

export const SCENES = {
  // birds flying across
  PHI: bird_('eagle'), BAL: bird_('raven', 'caw'), ATL: bird_('falcon'), ARI: bird_('cardinal', 'chirp'), SEA: bird_('seahawk'),
  // animals running or stampeding
  BUF: { run: stampede, sound: SOUNDS.stampede },
  LAR: { run: (fx, m) => runners(fx, m, ramSvg, HERD_BIG.slice(1)), sound: SOUNDS.stampede },
  DEN: { run: (fx, m) => runners(fx, m, () => horseSvg(m.accent, m.secondary), TRIO), sound: SOUNDS.gallop },
  DET: { run: (fx, m) => runners(fx, m, () => lionSvg(), SOLO, false), sound: SOUNDS.roar },
  CHI: { run: (fx, m) => runners(fx, m, () => bearSvg(), SOLO), sound: SOUNDS.roar },
  // big cats
  CAR: { run: (fx, m) => catPounce(fx, m, { body: '#111111', stroke: '#0085CA', eye: '#7fd3ff' }), sound: SOUNDS.roar },
  JAX: { run: (fx, m) => catProwl(fx, m, { body: '#d99a2b', stroke: '#006778', eye: '#c7e64a', spots: true }), sound: SOUNDS.growl },
  CIN: { run: tigerPop, sound: SOUNDS.roar },
  // cheerleaders
  DAL: cheer_('DAL'), CLE: cheer_('CLE'), IND: cheer_('IND'), NE: cheer_('NE'), NO: cheer_('NO'), SF: cheer_('SF'), TEN: cheer_('TEN'),
  // fans in the stands
  GB: fans_('GB'), HOU: fans_('HOU'), LV: fans_('LV'), MIN: fans_('MIN'), NYG: fans_('NYG'), PIT: fans_('PIT'), WAS: fans_('WAS'),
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
