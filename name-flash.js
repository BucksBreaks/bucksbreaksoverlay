// Flashes the buyer's name across the screen in team colours ("TAKEN BY" + name).
// Used by team-alerts.html and division-alerts.html. The name comes from the stream board data
// (the control center writes the buyer's name as the value of each taken team).

const CSS = `
.nf{position:absolute;left:0;right:0;top:var(--top,74%);height:0;z-index:12;pointer-events:none}
.nf-band{position:absolute;left:-6vw;right:-6vw;top:0;transform:translate(115vw,-50%) skewX(-14deg);padding:1.4vmin 0 1.8vmin;
  background:linear-gradient(90deg,var(--nf-a),var(--nf-b));border-top:.7vmin solid #fff;border-bottom:.7vmin solid #fff;
  box-shadow:0 0 3vmin var(--nf-a),0 1.6vmin 2.4vmin rgba(0,0,0,.45);overflow:hidden;
  animation:nf-in .42s cubic-bezier(.2,.9,.25,1.15) var(--nf-delay) forwards,nf-out .38s cubic-bezier(.6,0,.9,.4) var(--nf-out) forwards}
.nf-band::after{content:"";position:absolute;top:0;bottom:0;left:-30%;width:22%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);
  animation:nf-shine .7s ease-in-out calc(var(--nf-delay) + .45s) 2}
.nf-by{display:block;text-align:center;transform:skewX(14deg);font:900 clamp(14px,2.6vmin,30px)/1 Arial,Helvetica,sans-serif;letter-spacing:.35em;color:#ffe066;text-shadow:0 2px 0 #000}
.nf-name{display:block;text-align:center;transform:skewX(14deg);margin-top:.6vmin;font:1000 clamp(34px,9vmin,110px)/1.02 Arial Black,Arial,Helvetica,sans-serif;color:#fff;
  letter-spacing:.03em;white-space:nowrap;text-shadow:0 .5vmin 0 #000,0 0 2.4vmin rgba(255,255,255,.7);animation:nf-pulse .36s ease-in-out calc(var(--nf-delay) + .4s) 3 alternate}
@keyframes nf-in{to{transform:translate(0,-50%) skewX(-14deg)}}
@keyframes nf-out{from{transform:translate(0,-50%) skewX(-14deg)}to{transform:translate(-120vw,-50%) skewX(-14deg)}}
@keyframes nf-shine{from{left:-30%}to{left:110%}}
@keyframes nf-pulse{from{transform:skewX(14deg) scale(1)}to{transform:skewX(14deg) scale(1.08)}}
`;

let added = false;

/**
 * Adds the name banner to an alert. Does nothing when there is no name (older data sends `true`).
 * opts: { accent, secondary, delay (s), hold (s), top (css) }
 */
export function flashName(fx, name, opts = {}) {
  if (typeof name !== 'string' || !name.trim()) return false;
  if (!added) {
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
    added = true;
  }
  const delay = opts.delay ?? 1.0, hold = opts.hold ?? 1.6;
  const wrap = document.createElement('div');
  wrap.className = 'nf';
  if (opts.top) wrap.style.setProperty('--top', opts.top);
  const band = document.createElement('div');
  band.className = 'nf-band';
  band.style.setProperty('--nf-a', opts.accent || '#e31b23');
  band.style.setProperty('--nf-b', opts.secondary || '#111');
  band.style.setProperty('--nf-delay', delay + 's');
  band.style.setProperty('--nf-out', (delay + 0.42 + hold) + 's');
  const by = document.createElement('span');
  by.className = 'nf-by';
  by.textContent = opts.caption || 'TAKEN BY';
  const nm = document.createElement('span');
  nm.className = 'nf-name';
  nm.textContent = name.trim().slice(0, 30); // textContent: a buyer's name is never treated as HTML
  // long names shrink to fit one line
  if (nm.textContent.length > 14) nm.style.fontSize = `clamp(26px, ${Math.max(4.5, 9 * 14 / nm.textContent.length)}vmin, 110px)`;
  band.append(by, nm);
  wrap.appendChild(band);
  fx.appendChild(wrap);
  return true;
}
