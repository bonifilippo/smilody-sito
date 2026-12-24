let L = null; const misura = document.createElement('canvas').getContext('2d');
export const dito = (document.fonts?.load('80px Smilody') || Promise.resolve()).then(() => { L = true; }).catch(() => {});
export function tratti(el) {
  if (!L) return null; const b = el.getBoundingClientRect(), righe = []; if (!b.width) return null;
  const f = parseFloat(getComputedStyle(el).fontSize), w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), R = document.createRange(); let ora = null, n = 0; misura.font = `${f}px Smilody`; const su = misura.measureText('H').fontBoundingBoxAscent;
  for (let q; (q = w.nextNode());) for (let i = 0; i < q.data.length; i++) { R.setStart(q, i); R.setEnd(q, i + 1); const r = R.getBoundingClientRect(); if (!r.width) continue; const y = r.top - b.top + su; if (!ora || Math.abs(ora.y - y) > f * .5) righe.push(ora = { s: '', x: r.left - b.left, y, l: 0 }); ora.s += q.data[i]; ora.l = r.right - b.left - ora.x; n++; }
  return { f, righe, n, l: b.width, a: b.height };
}
export const durata = T => Math.min(1.6, .45 + T.n * .026);
export function lettere(g, T, x = 0, y = 0, z = 1, orlo = 0) {
  g.lineJoin = 'round';
  g.font = `${T.f * z}px Smilody`; g.lineWidth = orlo * T.f * z; for (const r of T.righe) { if (orlo) g.strokeText(r.s, x + r.x * z, y + r.y * z); g.fillText(r.s, x + r.x * z, y + r.y * z); }
}
export function scopri(g, T, k, x = 0, y = 0, z = 1) {
  if (k >= 1) return; const f = T.f * z, tot = T.righe.reduce((s, r) => s + r.l * z + f, 0); let resto = k * tot; g.save(); g.globalCompositeOperation = 'destination-in'; g.lineCap = g.lineJoin = 'round'; g.lineWidth = f * 1.34; g.strokeStyle = '#000'; g.beginPath();
  for (const r of T.righe) { if (resto <= 0) break; const l = r.l * z + f, q = Math.min(resto, l), y0 = y + r.y * z - f * .3; for (let i = 0; i <= 24; i++) { const u = q * i / 24, X = x + r.x * z - f * .5 + u, Y = y0 + Math.sin(u / f * 2.3) * f * .07; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } resto -= l; }
  g.stroke(); g.restore();
}
const vetro = new Image(); vetro.src = 'foto/vetro.webp'; const foglio = (l, a) => { const c = document.createElement('canvas'); c.width = l; c.height = a; return c; };
function bagna(o) {
  const { width: l, height: a } = o.c, T = o.T, z = o.z, f = T.f * z, m = o.m * z, F = foglio(l, a), g = F.getContext('2d'), P = foglio(l, a), p = P.getContext('2d'), N = foglio(l, a), n = N.getContext('2d');
  p.fillStyle = '#000'; lettere(p, T, m, m, z); n.fillStyle = '#000'; n.fillRect(0, 0, l, a); n.globalCompositeOperation = 'destination-out'; n.drawImage(P, 0, 0);
  g.fillStyle = o.colore; g.fillRect(0, 0, l, a); if (vetro.naturalWidth) { const k = Math.max(l / 1400, a / 700, .5); g.drawImage(vetro, (l - 1400 * k) / 2, (a - 700 * k) / 2, 1400 * k, 700 * k); } g.globalCompositeOperation = 'destination-in'; g.drawImage(P, 0, 0); g.globalCompositeOperation = 'source-atop';
  for (const [c, b, y] of [['rgba(2,22,66,.30)', .05, .014], ['rgba(232,246,252,.62)', .055, 0], ['rgba(244,251,254,.8)', .014, 0]]) { g.shadowColor = c; g.shadowBlur = b * f; g.shadowOffsetY = y * f; g.drawImage(N, 0, 0); }
  const U = foglio(l, a), u = U.getContext('2d'); u.shadowColor = 'rgba(255,255,255,.95)'; u.shadowBlur = .07 * f; u.drawImage(F, 0, 0); u.shadowBlur = Math.max(1, .008 * f); u.shadowOffsetY = Math.max(1, .012 * f); u.drawImage(F, 0, 0); u.shadowColor = 'transparent';
  return U;
}
const inCorso = [], fatti = [];
export function daScrivere(elementi) {
  const o = new IntersectionObserver(v => v.forEach(e => { if (!e.isIntersecting) return; o.unobserve(e.target); inCorso.push({ el: e.target, t: e.boundingClientRect.top < innerHeight * .12 ? 9 : 0 }); }), { rootMargin: '0px 0px -14% 0px', threshold: .3 }); elementi.forEach(e => { e.classList.add('attesa'); o.observe(e); });
}
export function rifai() { for (const o of fatti.splice(0)) { o.c.remove(); o.el.classList.remove('bagnato'); inCorso.push({ el: o.el, t: 9 }); } }
function posa(o) {
  const r = Math.min(2, devicePixelRatio || 1), m = Math.ceil(o.T.f * .3); o.z = r; o.m = m; o.c = foglio((o.T.l + m * 2) * r, (o.T.a + m * 2) * r); o.c.className = 'scrive'; o.c.setAttribute('aria-hidden', 'true'); const b = o.el.getBoundingClientRect(), p = (o.el.offsetParent || o.el.parentElement.closest('footer,section,div')), q = p.getBoundingClientRect(); Object.assign(o.c.style, { left: b.left - q.left - m + 'px', top: b.top - q.top - m + 'px', width: o.T.l + m * 2 + 'px', height: o.T.a + m * 2 + 'px' }); p.append(o.c);
  o.colore = getComputedStyle(o.el).getPropertyValue('--segno').trim() || '#0b4fae'; if (o.colore !== '#fff') o.finite = bagna(o);
}
export function scrivi(dt) {
  for (let i = inCorso.length - 1; i >= 0; i--) {
    const o = inCorso[i]; if (!o.c) { o.T = tratti(o.el); if (!o.T) { o.el.classList.remove('attesa'); inCorso.splice(i, 1); continue; } posa(o); }
    o.t += dt; const k = Math.min(1, o.t / durata(o.T)), g = o.c.getContext('2d'); g.clearRect(0, 0, o.c.width, o.c.height); if (o.finite) g.drawImage(o.finite, 0, 0); else { g.fillStyle = o.colore; lettere(g, o.T, o.m * o.z, o.m * o.z, o.z); } scopri(g, o.T, k, o.m * o.z, o.m * o.z, o.z);
    if (k >= 1) { inCorso.splice(i, 1); o.el.classList.remove('attesa'); if (o.finite) { o.el.classList.add('bagnato'); fatti.push(o); } else o.c.remove(); }
  }
}
