import { NOMI } from './testi.js';
const Z = [0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 3, 3];
const LATO = 2.84, I = {}, FATTI = new Map(); let D = null, pronti = false;
const nuova = (l, a) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(l)); c.height = Math.max(1, Math.round(a)); return c; };
const carica = n => new Promise((si, no) => { const i = new Image(); i.onload = () => { I[n] = i; si(); }; i.onerror = no; i.src = `foto/${n}.webp`; });
export const denti = Promise.all([fetch('foto/denti.json').then(r => r.json()).then(j => { D = j.anello.denti; }), ...['anello_puliti', 'anello_velati', 'anello_accesi', 'spazzolino_lato', 'spazzolino_dorso', 'marchio_manico'].map(carica)]).then(() => {
  { const p = I.anello_puliti, c = nuova(p.naturalWidth, p.naturalHeight), g = c.getContext('2d'); g.drawImage(p, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#ffd338'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(p, 0, 0); I.anello_gialli = c; }
  for (const n of ['lato', 'dorso']) {
    const s = I['spazzolino_' + n], w = s.naturalWidth, h = s.naturalHeight;
    const c = nuova(w + 120, h + 120), g = c.getContext('2d'); g.shadowColor = 'rgba(2,14,36,.55)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.drawImage(s, 60, 60); I[n] = c; }
  pronti = true;
}).catch(e => console.warn('denti', e));
const STATO = { fare: 'anello_velati', ora: 'anello_accesi', fatta: 'anello_puliti', forte: 'anello_gialli' };
const contorno = (g, q, l) => { q.forEach(([x, y], i) => i ? g.lineTo(x * l, y * l) : g.moveTo(x * l, y * l)); g.closePath(); };
function posa(g, nome, l, quali, lato = 'tutto') { g.save(); g.beginPath(); D.forEach((d, i) => { if (quali(i) && d[lato]) contorno(g, d[lato], l); }); g.clip(); g.drawImage(I[nome], 0, 0, l, l); g.restore(); }
function foto(l, stati) {
  const k = `${l | 0} ${stati}`; let f = FATTI.get(k); if (f) return f; if (FATTI.size > 60) FATTI.clear(); const m = Math.round(l * .07), c = nuova(l + m * 2, l + m * 2), g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
  g.shadowColor = 'rgba(4,34,78,.42)'; g.shadowBlur = m * .9; g.shadowOffsetY = m * .42; g.drawImage(I.anello_velati, m, m, l, l); g.shadowColor = 'transparent'; g.translate(m, m); stati.forEach((s, z) => { if (s !== 'fare') posa(g, STATO[s], l, i => Z[i] === z); });
  let luce = null; if (stati.includes('ora')) { luce = nuova(l + m * 2, l + m * 2); const h = luce.getContext('2d'); h.translate(m, m); h.shadowColor = '#4ff0c4'; h.shadowBlur = m * .75; h.beginPath(); D.forEach((d, i) => { if (stati[Z[i]] === 'ora') contorno(h, d.tutto, l); }); h.fillStyle = '#4ff0c4'; h.fill(); h.fill(); }
  FATTI.set(k, f = { c, luce, m }); return f;
}
const densita = g => g.getTransform().a;
function posaFoto(g, f, l, polso) { g.imageSmoothingQuality = 'high'; if (f.luce) { g.globalAlpha = .35 + .65 * polso; g.drawImage(f.luce, -f.m, -f.m); g.globalAlpha = 1; } g.drawImage(f.c, -f.m, -f.m); if (f.luce) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .22 * polso; g.drawImage(f.luce, -f.m, -f.m); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } }
function lampo(g, x, y, r, a) { if (a <= 0) return; g.save(); g.translate(x, y); g.globalAlpha = a; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = r * .6; g.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .13 : r, b = i * Math.PI / 4; g.lineTo(Math.cos(b) * q, Math.sin(b) * q); } g.closePath(); g.fill(); g.restore(); }
export function anello(g, cx, cy, lato, stati, { polso = 0, brilla = -1 } = {}) {
  if (!pronti) return; const r = densita(g), l = Math.round(lato * r), f = foto(l, stati); g.save(); g.translate(cx - lato / 2, cy - lato / 2); g.scale(1 / r, 1 / r); posaFoto(g, f, l, polso);
  if (brilla >= 0) for (let j = 0; j < 3; j++) { const q = brilla * .55 + j / 3, i = Math.floor(q * 8 + j * 5) % 24, d = APERTA[i], p = punto(d.a, d.su), k = (q * 8) % 1; lampo(g, l / 2 + (p.x * 1.03 - .05) * l / LATO, l / 2 + (p.y * 1.03 - .06) * l / LATO, l * .055, Math.sin(k * Math.PI) ** 2); } g.restore();
}
const L = [1, .84, .9, .92, 1.12, 1.04], P = [.94, .9, 1, 1.16, 1.34, 1.28], ALTO = .96, FINE = 1.5, GAP = .13;
const APERTA = (() => {
  const passi = 400, lung = [0]; for (let i = 1; i <= passi; i++) { const a = FINE * (i - .5) / passi; lung.push(lung[i - 1] + Math.hypot(Math.cos(a), ALTO * Math.sin(a)) * FINE / passi); }
  const u = lung[passi] / (L.reduce((s, x) => s + x) + .06), angolo = s => { let i = lung.findIndex(x => x >= s); if (i < 0) i = passi; return FINE * i / passi; }, r = []; let s = .003 * u;
  L.forEach((l, i) => { const a = angolo(s + l * u / 2); for (const v of [-1, 1]) r.push({ a: a * v, l: l * u, p: P[i] * u }); s += (l + .005) * u; }); r.sort((x, y) => x.a - y.a); return [...r.map(d => ({ ...d, su: true })), ...r.map(d => ({ ...d, su: false }))];
})();
function punto(a, su) { return { x: Math.sin(a), y: su ? -ALTO * Math.cos(a) - GAP : ALTO * Math.cos(a) + GAP, n: Math.atan2(su ? -Math.cos(a) : Math.cos(a), ALTO * Math.sin(a)) }; }
export function cerchia(g, cx, cy, lato, z, colore) {
  const S = lato / LATO, d = APERTA.filter((_, i) => Z[i] === z).map(x => punto(x.a, x.su)), a = d[0], b = d[d.length - 1], x = (a.x + b.x) / 2 * .5 + d[d.length >> 1].x * .5, y = (a.y + b.y) / 2 * .5 + d[d.length >> 1].y * .5, q = Math.atan2(b.y - a.y, b.x - a.x), l = Math.hypot(b.x - a.x, b.y - a.y) / 2 + .27;
  g.save(); g.translate(cx + x * S, cy + y * S); g.rotate(q); g.scale(S, S); g.strokeStyle = colore; g.lineWidth = Math.max(.075, 2.6 / S); g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 64; i++) { const t = -2.3 + i / 64 * 6.75, r = 1 + .055 * Math.sin(t * 1.3 + z) + i / 64 * .07; g.lineTo(Math.cos(t) * l * r, Math.sin(t) * .33 * r); } g.stroke(); g.restore();
}
export function posto(lato, z, k) {
  const zona = APERTA.filter((_, i) => Z[i] === z); if (z > 2) zona.reverse(); const S = lato / LATO, v = Math.max(0, Math.min(zona.length - 1, k * zona.length - .5)), i = Math.floor(v), d = zona[i], e = zona[Math.min(zona.length - 1, i + 1)], m = v - i, p = punto(d.a + (e.a - d.a) * m, d.su);
  return { x: p.x * S, y: p.y * S, a: p.n + Math.PI / 2, verso: (d.su ? 1 : -1) * (z === 2 || z === 3 ? -1 : 1) };
}
export function giro(g, cx, cy, lato, { z = 0, parte = 0, k = 0, passo = 0, polso = 0, spazzolino = true, stati = null, mossa = null, vola = null, mole = .88 } = {}) {
  if (!pronti) return; const r = densita(g), l = Math.round(lato * r), S = l / LATO, f = foto(l, stati || NOMI.map((_, i) => i === z ? 'ora' : i < z ? 'fatta' : 'fare')); g.save(); g.translate(cx - lato / 2, cy - lato / 2); g.scale(1 / r, 1 / r); posaFoto(g, f, l, polso);
  if (z < 6) {
    const zona = APERTA.map((d, i) => ({ ...d, i })).filter(d => Z[d.i] === z); if (z > 2) zona.reverse(); const dove = k * zona.length;
    ['fuori', 'dentro', 'sopra'].forEach((n, j) => { if (j < parte) posa(g, 'anello_puliti', l, i => Z[i] === z, n); else if (j === parte) { posa(g, 'anello_puliti', l, i => zona.slice(0, dove | 0).some(d => d.i === i), n); const d = zona[dove | 0]; if (d) { const p = punto(d.a, d.su), q = dove % 1, w = d.l * S * 1.2; g.save(); g.translate(l / 2 + p.x * S, l / 2 + p.y * S); g.rotate(p.n + Math.PI / 2); g.beginPath(); g.rect(z > 2 ? w / 2 - w * q : -w / 2, -d.p * S, w * q, d.p * S * 2); g.rotate(-p.n - Math.PI / 2); g.translate(-l / 2 - p.x * S, -l / 2 - p.y * S); g.clip(); posa(g, 'anello_puliti', l, i => i === d.i, n); g.restore(); } } });
    if (spazzolino) {
      const v = Math.max(0, Math.min(zona.length - 1, dove - .5)), i = Math.floor(v), d = zona[i], e = zona[Math.min(zona.length - 1, i + 1)], m = v - i, ang = d.a + (e.a - d.a) * m, p = punto(ang, d.su), lat = [1, -1, 0][parte], prof = d.p + (e.p - d.p) * m;
      const o = vola || { x: p.x * S / r, y: p.y * S / r, a: p.n + Math.PI / 2 }; g.translate(l / 2 + o.x * r, l / 2 + o.y * r); g.rotate(o.a); const destra = Z[d.i] === 2 || Z[d.i] === 3, verso = (d.su ? 1 : -1) * (destra ? -1 : 1); g.translate((mossa ?? Math.cos(passo) * .5) * .1 * S, (-lat * (prof / 2 + .09) + (mossa === null ? Math.sin(passo) : 0) * (lat ? .02 : .035)) * S); const V = vola ? vola.verso : verso; g.scale(mole, mole); g.save(); g.scale(V, lat < 0 ? -1 : 1);
      const im = lat ? I.lato : I.dorso, u = 1.18 / 800 * S; g.drawImage(im, (-60 - 171.4) * u, (-60 - (lat ? 171.4 : 148.6)) * u, im.width * u, im.height * u); g.restore();
      g.translate(.70 * V * S, -.0843 * lat * S); if (Math.cos(o.a) < 0) g.rotate(Math.PI); g.globalAlpha = Math.min(1, Math.abs(Math.cos(o.a)) * 14); g.scale(Math.max(.05, Math.abs(V)), 1); g.imageSmoothingQuality = 'high'; g.drawImage(I.marchio_manico, -.255 * S, -.0813 * S, .51 * S, .1626 * S);
    }
  }
  g.restore();
}
export function tela(c, l, a) { const r = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(l * r) || c.height !== Math.round(a * r)) { c.width = Math.round(l * r); c.height = Math.round(a * r); } const g = c.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, l, a); return g; }
