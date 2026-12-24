import { anello, giro, posto, tela, denti } from './arcata.js';
import { T, NOMI, versione } from './testi.js';
import ORME from './orme.js';
import { dito, tratti, lettere, scopri, durata, daScrivere, rifai, scrivi as scriviTitoli } from './dito.js';
import { creaScena } from './scena.js';
import { creaAcqua } from './acqua.js';
import { Musica, prepara } from './musica.js';
const $ = id => document.getElementById(id), lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), dolce = x => { x = lim(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, LATI = T.parti, senzaPunto = x => x.replace(/\.$/, ''), root = document.documentElement;
let t = 0, prima = performance.now(), battito = 0, mx = 0, my = 0, px = 0, py = 0;
Musica.sulBattito = () => { battito = 1; };
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
const orologio = s => { s = Math.max(0, Math.ceil(s - .001)); return (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); };

let suona = false, alto = 0;
const accendi = () => { if (!suona) suona = Musica.parti(); $('suono').hidden = !suona; return suona; };
const spegni = () => { Musica.zitta(); if (suona) Musica.ferma(); suona = false; $('suono').hidden = true; zittisci(); };
$('suono').onclick = spegni;
const di = k => { const v = versione(k); if (suona) Musica.di(v); return senzaPunto(T.voce[v]); };

const ui = document.createElement('canvas'); ui.width = 780; ui.height = 1688; const gu = ui.getContext('2d'); gu.scale(2, 2); let demo = { z: 0, k: 0 };
function schermata() {
  const g = gu, f = g.createLinearGradient(0, 0, 0, 844); f.addColorStop(0, '#1c86f2'); f.addColorStop(1, '#0a56c4'); g.fillStyle = f; g.fillRect(0, 0, 390, 844); g.textAlign = 'center'; const p = Math.min(2, demo.k * 3 | 0); giro(g, 195, 316, 396, { z: demo.z, parte: p, k: demo.k * 3 - p, passo: t * 10, polso: .5 }); g.fillStyle = '#fff'; g.font = '88px Smilody, serif'; g.fillText(orologio(120 - (demo.z + demo.k) * 20), 195, 336); g.fillStyle = '#4ff0c4'; g.font = '31px Smilody, serif'; g.fillText(T.bene, 195, 376);
  const n = g.createLinearGradient(0, 560, 0, 844); n.addColorStop(0, 'rgba(232,244,248,0)'); n.addColorStop(.3, 'rgba(232,244,248,.96)'); g.fillStyle = n; g.fillRect(0, 560, 390, 284); g.fillStyle = '#0b4fae'; g.font = '70px Smilody, serif'; const [a, b] = T.zone[demo.z].split('|'), corpo = Math.min(70, 70 * 350 / Math.max(g.measureText(a).width, g.measureText(b).width)); g.font = corpo + 'px Smilody, serif'; g.fillText(a, 195, 712); g.fillText(b, 195, 796);
}

const vap = document.createElement('canvas'), gv = vap.getContext('2d'), dita = document.createElement('canvas'), gd = dita.getContext('2d'), pa = document.createElement('canvas'), gp = pa.getContext('2d'), titoli = []; let scritto_da = 0; vap.width = vap.height = dita.width = dita.height = 8; let sporco = true, bagnato = 0, scala = 1, ditoX = null, ditoY = 0;
document.querySelectorAll('.passo .scritta').forEach((el, n) => { titoli[n] = { p: el.closest('.passo'), el, T: null, w: 0, a: 0, y: 0 }; });
function vapora(dt) {
  const l = Math.min(1500, vw * Math.min(1.5, devicePixelRatio || 1)) | 0, a = l * vh / vw | 0; if (vap.width !== l || vap.height !== a) { vap.width = dita.width = l; vap.height = dita.height = a; scala = l / vw; sporco = true; }
  scritto_da += dt;
  for (const o of titoli) { o.T ||= tratti(o.el); if (!o.T) continue; const su = o.p.v > .5 && (o !== titoli[0] || scritto_da > .8), w = quieto ? +su : su ? Math.min(1, o.w + dt / durata(o.T)) : o.a > 0 ? o.w : 0, al = su ? 1 : Math.max(0, o.a - dt * 2.6), y = o.p.y || 0; if (w !== o.w || al !== o.a || (al && y !== o.y)) { o.w = w; o.a = al; o.y = y; sporco = true; } }
  if (bagnato > 0) { bagnato -= dt; gd.globalCompositeOperation = 'destination-out'; gd.fillStyle = `rgba(0,0,0,${Math.min(1, dt * (bagnato < 1.2 ? 3 : .32))})`; gd.fillRect(0, 0, l, a); sporco = true; if (bagnato <= 0) gd.clearRect(0, 0, l, a); }
  if (!sporco) return; sporco = false; gv.globalCompositeOperation = 'source-over'; gv.fillStyle = '#000'; gv.fillRect(0, 0, l, a); gv.globalCompositeOperation = 'lighter'; if (bagnato > 0) gv.drawImage(dita, 0, 0);
  gv.globalCompositeOperation = 'lighten'; const v = vetro.getBoundingClientRect();
  for (const o of titoli) if (o.T && o.a > 0 && o.w > 0) { const r = o.el.getBoundingClientRect(), x = (r.left - v.left) * scala, y = (r.top - v.top) * scala, n = Math.round; if (pa.width !== l || pa.height !== a) { pa.width = l; pa.height = a; } gp.clearRect(0, 0, l, a); for (const [orlo, c] of [[.085, 26], [.062, 64], [.04, 110], [.02, 175], [0, 255]]) { gp.strokeStyle = gp.fillStyle = `rgb(${n(c * o.a)},0,0)`; lettere(gp, o.T, x, y, scala, orlo); } scopri(gp, o.T, o.w, x, y, scala); gv.drawImage(pa, 0, 0); }
  gv.globalAlpha = 1; scena.appanna(vap); scena.spessore((titoli[0].T?.f || 60) * scala * .012);
}
function strofina(e) {
  if (!scena || sed || film.getBoundingClientRect().bottom < 0) { ditoX = null; return; } const v = vetro.getBoundingClientRect(), x = (e.clientX - v.left) * scala, y = (e.clientY - v.top) * scala; if (y > vap.height) { ditoX = null; return; }
  if (ditoX !== null) { gd.globalCompositeOperation = 'source-over'; gd.lineCap = gd.lineJoin = 'round'; for (const [q, al] of [[1.25, .3], [1, .5], [.78, .9]]) { gd.strokeStyle = `rgba(0,255,0,${al})`; gd.lineWidth = Math.min(64, vw * .1) * scala * q; gd.beginPath(); gd.moveTo(ditoX, ditoY); gd.lineTo(x, y); gd.stroke(); } bagnato = 4.5; } ditoX = x; ditoY = y;
}
addEventListener('pointermove', strofina, { passive: true }); addEventListener('pointerdown', e => { ditoX = null; strofina(e); }, { passive: true }); document.addEventListener('pointerleave', () => { ditoX = null; });

function fuma(f, l, x, y, giu) { const s = f.lastElementChild; if (f.t !== s.textContent || f.l !== l) { f.t = s.textContent; f.l = l; f.w = s.offsetWidth; } f.style.transform = `translate(${x}px, ${y}px)`; f.style.setProperty('--fx', lim(x - f.w / 2, 12, l - f.w - 12) - x + 'px'); f.style.setProperty('--fy', giu + 'px'); }

const film = $('film'), passi = [...document.querySelectorAll('.passo')], vetro = document.querySelector('.vetro'), fumetto = vetro.querySelector('.fumetto'), spremuta = document.querySelector('.spremuta'); const stretto = matchMedia('(max-width:620px),(max-aspect-ratio:5/4)'); let largo = !stretto.matches, vw = 1, vh = 1, scena = null, acqua2 = null;
const PIANI = () => largo
  ? [{ x: 0, y: 768, h: 768, ax: 0, ay: 1 }, { x: 551, y: 640, h: 300, ax: .7, ay: .55 }, { x: 992, y: 236, h: 330, ax: .27, ay: .5 }]
  : [{ x: 768, y: 768, h: 768, ax: .5, ay: 1 }, { x: 551, y: 650, h: 300, ax: .5, ay: .5 }, { x: 980, y: 236, h: 320, ax: .5, ay: .5 }].map(p => ({ ...p, h: p.h / bordo, ay: p.ay * bordo }));
let bordo = 1, piani, fascia = .1;
function misura() {
  largo = !stretto.matches; { const c = getComputedStyle(passi[0]); bordo = largo ? 1 : (parseFloat(c.top) || innerHeight * .57) / innerHeight; } piani = PIANI(); sporco = true; for (const o of titoli) o.T = null; vw = vetro.clientWidth; vh = vetro.clientHeight; fascia = ($('testata').offsetHeight + 4) / vh; scena?.misure(vw, vh); acqua2?.misure(innerWidth, innerHeight);
}
const visibile = el => { const r = el.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50; };
let ultimaUi = -1, frase = -1, td = 0, ok = false, detto = '';
function avanza(dt, scatti) {
  td += dt / (ascolta ? 6 : 4); const ciclo = td % 6; demo = quieto ? { z: 1, k: .5 } : { z: ciclo | 0, k: ciclo % 1 }; if (Math.floor(t * scatti) !== ultimaUi) { ultimaUi = Math.floor(t * scatti); schermata(); return true; }
}

const apertura = $('apertura'), canta = $('canta'), telefono = $('telefono'), invita = apertura.querySelector('.comincia'), ripresa = apertura.querySelector('.ripresa>div'), alta = matchMedia('(max-aspect-ratio:8/15)'); telefono.prepend(ui); let girato = '';
const BASE = () => alta.matches ? 'canta_tel_base.mp4' : 'canta_base.mp4';
async function scegliFilmato() {
  const px = Math.max(innerWidth, innerHeight * 16 / 9) * (devicePixelRatio || 1), [nome, w, h] = alta.matches ? ['tel', 1080, 1448] : px > 2900 ? ['4k', 3840, 2160] : px > 2100 ? ['2k', 2560, 1440] : ['hd', 1920, 1080];
  if (navigator.mediaCapabilities) for (const [est, tipo] of [['mp4', 'video/mp4; codecs="hvc1.2.4.L150.B0"'], ['webm', 'video/webm; codecs="av01.0.12M.10"']]) {
    const c = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: tipo, width: w, height: h, bitrate: 4e6, framerate: 24 } }).catch(() => null); if (c?.supported && c.smooth && (c.powerEfficient || h < 1600)) return `canta_${nome}.${est}`;
  }
  return BASE();
}
function carica(f) { if (f === girato) return; girato = f; canta.classList.remove('gira'); canta.src = 'foto/' + f; canta.play().catch(() => {}); }
async function proietta() { if (!quieto && !navigator.connection?.saveData) carica(await scegliFilmato()); }
canta.addEventListener('error', () => { if (girato !== BASE()) carica(BASE()); }); canta.addEventListener('playing', () => canta.classList.add('gira')); alta.addEventListener('change', proietta);
new IntersectionObserver(v => { if (!girato) return; if (v[0].isIntersecting && !sed) canta.play().catch(() => {}); else canta.pause(); }).observe(apertura);
function giraApertura(dt) {
  if (!quieto) { const p = lim(-apertura.getBoundingClientRect().top / innerHeight); ripresa.style.transform = p ? `translateY(${(p * 14).toFixed(2)}%)` : ''; telefono.style.setProperty('--sale', (-p * 16).toFixed(2) + '%'); }
  avanza(dt, 30);
}
function giraFilm(dt) {
  const r = film.getBoundingClientRect(), p = lim(-r.top / (r.height - innerHeight)) * 2, i = Math.min(1, Math.floor(p)), e = dolce((p - i - .22) / .56), k = p >= 2 ? 1 : e, a = piani[i], b = piani[i + 1];
  passi.forEach((x, n) => { const v = lim(1.6 - Math.abs(i + k - n) * 3.4); if (x.v !== v) { x.v = v; x.style.opacity = v; x.style.visibility = v ? 'visible' : 'hidden'; x.y = (n - i - k) * 46; x.style.transform = `translateY(${x.y}px)`; } });
  spremuta.style.setProperty('--p', lim((i + k) / 2).toFixed(3)); spremuta.style.setProperty('--c', lim((i + k) * 3 - .4).toFixed(2));
  if (avanza(dt, 12) && scena) scena.aggiornaUi(ui);
  if (frase !== demo.z) { if (ascolta && frase >= 0) Musica.di(demo.z ? 'zona' + demo.z : 'via'); frase = demo.z; ok = false; detto = NOMI[demo.z]; }
  if (demo.k > .52 !== ok) { ok = demo.k > .52; if (ok) detto = ascolta ? di('giusto') : senzaPunto(T.voce.giusto); } if (fumetto.lastElementChild.textContent !== detto) fumetto.lastElementChild.textContent = detto;
  const h = Math.exp(mix(Math.log(a.h), Math.log(b.h), k)), v = { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), h, ax: mix(a.ax, b.ax, k), ay: mix(a.ay, b.ay, k) };
  px += (mx - px) * Math.min(1, dt * 3); py += (my - py) * Math.min(1, dt * 3); const S = quieto ? 0 : 1, zoom = h / 768;
  const q = scena?.disegna({ ...v, para: [S * (px * 22 + Math.sin(t * .35) * 5) * zoom ** .5, S * (py * 10) * zoom ** .5], t, nebbia: largo ? [lim(Math.abs(i + k - 2) * 2.4 - .9), lim(1.35 - Math.abs(i + k - 2) * 2.4), 0] : [0, 0, 1], bordo, cima: fascia }) || { x0: 0, y0: 0, l: 1344, h: 768 };
  const X = (988 - q.x0) / q.l * vw, Y = (240 - q.y0) / q.h * vh; fumetto.classList.toggle('via', Math.abs(i + k - 1) < .55 || X < 0 || X > vw); fuma(fumetto, vw, X, Y, vh / q.h * (i + k > 1.5 ? 62 : 96));
  if (scena) { if (!vetro.classList.contains('viva')) { vetro.classList.add('viva'); misura(); } vapora(dt); }
}

let ascolta = false; const bottone = $('ascolta'), zittisci = () => { ascolta = false; bottone.textContent = T.senti; bottone.setAttribute('aria-pressed', 'false'); };
bottone.onclick = () => { if (ascolta) return spegni(); spegni(); if (!accendi()) return; ascolta = true; bottone.textContent = T.basta; bottone.setAttribute('aria-pressed', 'true'); Musica.livello(3); td = demo.z % 5 + 1; Musica.di('zona' + (demo.z % 5 + 1)); };

const LATO = [[0, 1, 2], [5, 4, 3]], FRASE = ['vai_sinistra', 'vai_centro', 'vai_destra'], lati = [...document.querySelectorAll('.lati button')]; let chiede = 2, sta = -1, giuste = [0, 1], poi = 0;
function domanda() { $('chiede').textContent = T.lingua === 'de' ? NOMI[chiede] : NOMI[chiede].toLowerCase(); }
function rispondi(j) {
  if (poi) return; const riga = chiede < 3 ? 0 : 1; sta = LATO[riga][j]; const si = sta === chiede, r = $('risposta'); if (accendi()) { Musica.livello(2); Musica.chiudiPorta(false); } r.textContent = di(si ? 'giusto' : FRASE[LATO[riga].indexOf(chiede)]); r.className = si ? 'si' : 'no'; lati.forEach((b, i) => b.setAttribute('aria-pressed', i === j));
  if (si) poi = setTimeout(() => { giuste.push(chiede); if (giuste.length > 5) giuste = []; chiede = (chiede + 1) % 6; sta = -1; poi = 0; r.textContent = ''; r.className = ''; lati.forEach(b => b.removeAttribute('aria-pressed')); domanda(); }, 2300);
}
lati.forEach((b, j) => { b.onclick = () => rispondi(j); }); domanda();
function giraScoperta() {
  const c = $('dove'), l = c.clientWidth, st = NOMI.map((_, i) => giuste.includes(i) ? 'fatta' : i === chiede ? 'ora' : i === sta ? 'forte' : 'fare'), g = tela(c, l, l), polso = quieto ? .5 : .5 + .5 * Math.sin(t * 4);
  if (sta < 0) anello(g, l / 2, l / 2, l * 1.02, st, { polso }); else giro(g, l / 2, l / 2, l * 1.02, { z: sta, stati: st, parte: 0, k: .5, passo: quieto ? 0 : t * 12, polso });
}

const ORECCHIO = [1822, 668], TRATTO = 4.4, lei = $('lei'), quale = $('quale'), NOMI3 = [...document.querySelectorAll('.lati button')].map(b => b.textContent); let ormeDa = -1, ondaPrima = 0, vola = null;
const segnale = (z, u) => { const o = ORME[z], q = Math.max(0, Math.min(o.length - 1.001, u * 50)), i = q | 0; return (o[i] + (o[i + 1] - o[i]) * (q - i)) / 100; }, piano = (a, b, x) => { const k = lim((x - a) / (b - a)); return k * k * (3 - 2 * k); };
function giraOrme() {
  const c = $('orme'), l = c.clientWidth, a = c.clientHeight, g = tela(c, l, a); if (ormeDa < 0) { if (c.getBoundingClientRect().top > innerHeight * .7 && !quieto) return; ormeDa = t; }
  const via = quieto ? 2.2 : t - ormeDa, z = quieto ? 0 : (via / TRATTO | 0) % 3, q = quieto ? 2.2 : via % TRATTO, forza = piano(.35, .8, q) * (1 - piano(TRATTO - .4, TRATTO - .05, q)), k = lim((q - .4) / (TRATTO - .7)), mossa = segnale(z, q) * forza;
  const [px, py] = getComputedStyle(lei).objectPosition.split(' ').map(parseFloat), s = Math.max(lei.clientWidth / 2688, lei.clientHeight / 1536), ex = lei.offsetLeft + (lei.clientWidth - 2688 * s) * px / 100 + ORECCHIO[0] * s, ey = lei.offsetTop + (lei.clientHeight - 1536 * s) * py / 100 + ORECCHIO[1] * s;
  const largo = lei.clientWidth < l * .9, lato = largo ? Math.min(l * .34, a * .7) : Math.min(l * .74, a * .46), cx = largo ? l - lato * .5 - l * .085 : l / 2, cy = largo ? a * .585 : a - lato * .58, S = lato / 2.84;
  const m = posto(lato, z, k), dt = Math.min(.05, Math.max(0, t - ondaPrima)); ondaPrima = t; if (!vola || quieto) vola = { ...m }; else { const f = 1 - Math.exp(-dt * 9); vola.x += (m.x - vola.x) * f; vola.y += (m.y - vola.y) * f; vola.a += Math.atan2(Math.sin(m.a - vola.a), Math.cos(m.a - vola.a)) * f; vola.verso += (m.verso - vola.verso) * f; }
  const su = [Math.sin(vola.a), -Math.cos(vola.a)], lungo = [Math.cos(vola.a), Math.sin(vola.a)], fx = cx + vola.x + su[0] * S * .3 + lungo[0] * mossa * S * .1, fy = cy + vola.y + su[1] * S * .3 + lungo[1] * mossa * S * .1;
  const d = Math.hypot(fx - ex, fy - ey), sopra = largo ? piano(-.12, .3, vola.x / lato) : 0, P = [[ex, ey], largo ? [ex + d * .34, ey - a * (.04 + .4 * sopra)] : [ex + d * .3, ey + d * .2], [fx + su[0] * lato * (largo ? .3 : .42), fy + su[1] * lato * (largo ? .3 : .42) - sopra * Math.max(0, su[0]) * a * .52], [fx, fy]], G = largo ? Math.max(13, Math.min(l * .0125, 24)) : 11, fin = quieto ? 1 : piano(0, 1.1, via), punti = [], n = 110;
  for (let i = 0; i <= n * fin; i++) { const u = i / n, w = 1 - u, b = [w * w * w, 3 * w * w * u, 3 * w * u * u, u * u * u], e = [3 * w * w, 6 * w * u, 3 * u * u], x = P.reduce((r, p, j) => r + p[0] * b[j], 0), y = P.reduce((r, p, j) => r + p[1] * b[j], 0), tx = e.reduce((r, v, j) => r + v * (P[j + 1][0] - P[j][0]), 0), ty = e.reduce((r, v, j) => r + v * (P[j + 1][1] - P[j][1]), 0), h = Math.hypot(tx, ty) || 1, o = segnale(z, q + (u - 1) * .62) * forza * G * 1.75 * piano(0, .16, u) * (1 - piano(.84, 1, u)); punti.push([x - ty / h * o, y + tx / h * o]); }
  const traccia = (dx, dy) => { g.beginPath(); punti.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + dx, y + dy)); g.stroke(); }; g.lineCap = g.lineJoin = 'round';
  g.save(); g.shadowColor = 'rgba(6,41,79,.34)'; g.shadowBlur = G * .7; g.shadowOffsetY = G * .4; g.lineWidth = G; g.strokeStyle = '#1fb98f'; traccia(0, 0); g.restore();
  g.lineWidth = G * .86; g.strokeStyle = '#4ff0c4'; traccia(0, -G * .05); g.lineWidth = G * .2; g.strokeStyle = '#0b5fd0'; traccia(0, G * .2); g.lineWidth = G * .15; g.strokeStyle = 'rgba(255,255,255,.85)'; traccia(-G * .06, -G * .25);
  giro(g, cx, cy, lato, { z, k, mossa, vola, mole: 1, polso: .35 + .65 * Math.abs(mossa), stati: NOMI.map((_, i) => i === z ? 'ora' : i < z ? 'fatta' : 'fare') });
  if (quale.textContent !== NOMI3[z]) quale.textContent = NOMI3[z]; quale.style.cssText = `left:${cx.toFixed(1)}px;top:${cy.toFixed(1)}px;font-size:${(lato * .115).toFixed(1)}px;opacity:${(quieto ? 1 : piano(.1, .5, q) * (1 - piano(TRATTO - .3, TRATTO, q))).toFixed(2)}`;
}

const ZONA = 5, GIRI = [0, 1, 2, 0], FRASI = ['giro2', 'giro3', 'giro4', 'via', 'zona1', 'zona2', 'zona3', 'zona4', 'zona5', 'dentro', 'dentro2', 'mastichi', 'mastichi2', 'aspetto', 'aspetto2', 'fine', 'fine2', 'fine3']; let sed = null, sveglia = null, chiChiama = null;
const scrivi = (a, b) => { $('zona').textContent = a.replace(/ (?=\S+$)/, '\u00a0'); $('lato').textContent = b; };
function inizia(e) {
  if (e?.currentTarget && !e.currentTarget.closest('#guida')) chiChiama = e.currentTarget; spegni(); Musica.chiudiPorta(false); accendi(); Musica.bpm = 132; Musica.livello(0); $('suono').hidden = true;
  sed = { z: 0, giro: 0, t: -6, detta: 0, scritta: false, ferma: false, finita: false }; root.classList.add('seduta'); canta.pause(); $('guida').hidden = false; $('esito').hidden = true; $('resta').hidden = false; scrivi(...T.via); FRASI.forEach(k => Musica.frase(k)); Musica.di('via'); acqua2 ||= creaAcqua($('acqua2')); misura(); $('esci').focus({ preventScroll: true });
  try { navigator.wakeLock?.request('screen').then(w => { sveglia = w; }).catch(() => {}); } catch {}
}
function smetti() { sed = null; root.classList.remove('seduta'); if (girato && apertura.getBoundingClientRect().bottom > 0) canta.play().catch(() => {}); $('guida').hidden = true; spegni(); sveglia?.release?.(); sveglia = null; chiChiama?.focus({ preventScroll: true }); }
const NEGOZIO = ''; document.querySelectorAll('.comincia').forEach(x => { x.onclick = inizia; }); document.querySelectorAll('.offerta button').forEach(x => { x.onclick = e => { if (NEGOZIO) location.href = NEGOZIO; else inizia.call(x, e); }; }); $('ancora').onclick = inizia; $('esci').onclick = smetti; $('costo').onclick = () => { smetti(); $('piani').scrollIntoView({ behavior: quieto ? 'instant' : 'smooth' }); };
$('guida').addEventListener('click', e => { if (e.target.closest('button') || !sed || sed.finita) return; sed.ferma = !sed.ferma; Musica.livello(sed.ferma ? 0 : strato()); if (sed.ferma) { scrivi(...T.aspetto); di('aspetto'); } else sed.scritta = false; });
const passate = () => sed.giro * 6 + sed.z, strato = () => 1 + Math.min(5, passate() >> 2);
addEventListener('keydown', e => { if (sed && e.key === 'Escape') smetti(); });
function giraSeduta(dt) {
  if (!sed.ferma && !sed.finita) {
    sed.t += dt * (window.__corri || 1);
    if (sed.t >= 0 && !sed.scritta) { sed.scritta = true; scrivi(NOMI[sed.z], LATI[GIRI[sed.giro]]); Musica.livello(strato()); }
    if (sed.t > ZONA * .8 && sed.detta === passate()) { sed.detta++; if (sed.z < 5) Musica.di('zona' + (sed.z + 1)); else if (sed.giro < 3) Musica.di('giro' + (sed.giro + 2)); }
    $('resta').textContent = sed.t < 0 ? Math.ceil(-sed.t) : orologio(Math.floor(passate() * ZONA + sed.t));
    if (sed.t >= ZONA) { sed.t = 0; sed.scritta = false; if (++sed.z > 5) { sed.z = 0; sed.giro++; } if (sed.giro > 3) { sed.giro = 3; sed.finita = true; $('resta').hidden = true; scrivi(...T.finito); $('esito').hidden = false; di('fine'); Musica.livello(7); $('costo').focus({ preventScroll: true }); } }
  }
  acqua2?.disegna(quieto ? 4 : t, .5, .4, sed.finita ? 1 : .35 + passate() / 48, .35); const c = $('bocca'), l = c.clientWidth, a = c.clientHeight, w = Math.min(l * 1.1, a * 1.06), g = tela(c, l, a);
  if (sed.finita) return anello(g, l / 2, a / 2, w, NOMI.map(() => 'fatta'), { brilla: quieto ? -1 : t });
  giro(g, l / 2, a / 2, w, { z: sed.z, parte: GIRI[sed.giro], stati: NOMI.map((_, i) => i === sed.z ? 'ora' : sed.giro || i < sed.z ? 'fatta' : 'fare'), k: lim(Math.max(0, sed.t / ZONA)), passo: quieto || sed.ferma ? 0 : t * 13.8, polso: quieto ? .4 : sed.ferma ? 0 : .3 + battito * .7 });
}

function gira(ora) {
  requestAnimationFrame(gira); const dt = Math.min(.05, (ora - prima) / 1000); prima = ora; if (document.hidden) return; t += dt; battito *= Math.exp(-dt * 6.5);
  if (sed) { const su = Math.round($('zona').parentElement.offsetTop / innerHeight * 100); if (su !== alto) { alto = su; $('guida').style.setProperty('--su', su + '%'); } return giraSeduta(dt); }
  if (visibile($('scoperta'))) giraScoperta(); if (visibile($('perche'))) giraOrme(); scriviTitoli(dt); { const su = apertura.getBoundingClientRect().bottom, giu = film.getBoundingClientRect(); root.classList.toggle('inizio', invita.getBoundingClientRect().bottom > 70); film.style.setProperty('--sopra', Math.min(innerHeight * .42, Math.max(0, giu.top)).toFixed(0) + 'px'); root.classList.toggle('specchio', su > innerHeight * .93 || (!!scena && giu.top < 40 && giu.bottom > innerHeight * .98)); if (su > 0) giraApertura(dt); else if (visibile(film)) return giraFilm(dt); } if (visibile(film)) giraFilm(0);
}
if (!quieto) { const o = new IntersectionObserver(v => v.forEach(x => { if (x.isIntersecting) { x.target.classList.replace('daspremere', 'spreme'); o.unobserve(x.target); } }), { threshold: .4 }); document.querySelectorAll('main section:not(#film) .comincia, footer .comincia').forEach(b => { b.classList.add('daspremere'); o.observe(b); }); }
const pronta = () => root.classList.add('pronta', 'firmata');
{ const m = document.querySelector('footer .marchio'), o = new IntersectionObserver(v => { if (v[0].isIntersecting) { m.classList.add('firmata'); o.disconnect(); } }, { rootMargin: '60px' }); if (quieto) m.classList.add('firmata'); else o.observe(document.querySelector('.legale')); }
async function avvia() {
  prepara(); if (!quieto) daScrivere([...document.querySelectorAll('main section:not(#film) h2, footer h2')]); denti.then(() => { schermata(); scena?.aggiornaUi(ui); }); dito.then(() => { for (const o of titoli) o.T = null; schermata(); scena?.aggiornaUi(ui); }); let attesa = 0, eraLargo = innerWidth; addEventListener('resize', () => { misura(); if (innerWidth === eraLargo) return; eraLargo = innerWidth; clearTimeout(attesa); attesa = setTimeout(rifai, 200); }); misura(); requestAnimationFrame(gira); document.fonts?.ready.then(() => { schermata(); scena?.aggiornaUi(ui); });
  schermata(); proietta();
  scena = await creaScena($('spalla'), { foto: 'foto/spalla.webp', prof: 'foto/spalla_prof.png', ui, vapore: vap, schermo: [[498.6, 583.4], [573.6, 576], [604.4, 738.6], [529.2, 749.6]] }).catch(e => { console.warn(e); return null; }); misura(); pronta();
}
document.addEventListener('visibilitychange', () => { if (document.hidden && suona && !sed) spegni(); });
window.__s = { stato: () => ({ suona, sed: sed && { ...sed }, resta: $('resta').textContent, detta: Musica.detta, demo, scena: !!scena, passo: passi.findIndex(p => p.v > .9) }), Musica, ui };
avvia();
