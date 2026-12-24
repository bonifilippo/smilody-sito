import { T } from './testi.js';
const SR = 44100, TAU = Math.PI * 2;
let seme = 7; const caso = () => { seme = (seme * 16807) % 2147483647; return seme / 1073741823.5 - 1; };
const crea = (sec, f) => { const a = new Float32Array(SR * sec | 0); f(a); const n = 400; for (let i = 0; i < n; i++) a[a.length - 1 - i] *= i / n; return a; };
const nota = n => 440 * 2 ** ((n - 9) / 12);
function banda(a, fc, q, tipo) {
  const w = TAU * fc / SR, al = Math.sin(w) / (2 * q), c = Math.cos(w), a0 = 1 + al;
  const b = tipo === 'alto' ? [(1 + c) / 2, -(1 + c), (1 + c) / 2] : [al, 0, -al];
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < a.length; i++) { const x = a[i], y = (b[0] * x + b[1] * x1 + b[2] * x2 + 2 * c * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; a[i] = y; }
}
const armoniche = (a, f, n, amp, dec, giro = 0) => {
  for (let k = 1; k <= n && f * k < 9000; k++) { const w = TAU * f * k / SR, e = Math.exp(-dec(k) / SR), co = Math.cos(w) * e, si = Math.sin(w) * e; let x = amp(k) * Math.cos(giro * k), y = amp(k) * Math.sin(giro * k), t; for (let i = 0; i < a.length; i++) { a[i] += y; t = x * co - y * si; y = x * si + y * co; x = t; } }
};
const attacco = (a, s) => { const n = SR * s | 0; for (let i = 0; i < n && i < a.length; i++) a[i] *= i / n; };

export const ACCORDI = [[-3, 0, 4, 7], [-7, -3, 0, 4], [-5, 0, 4, 7], [-5, -1, 2, 4]], BASSO = [-27, -31, -24, -29];
export const TEMA = [{ 0: 16, 3: 19, 6: 21, 10: 19, 12: 16 }, { 0: 16, 3: 14, 6: 12, 10: 9, 12: 12 }, { 0: 16, 3: 19, 6: 24, 10: 21, 12: 19 }, { 0: 19, 3: 16, 6: 14, 10: 11, 14: 14 },
  { 0: 16, 3: 19, 6: 21, 10: 24, 12: 21 }, { 0: 21, 3: 19, 6: 16, 10: 12 }, { 0: 24, 3: 21, 6: 19, 10: 16, 12: 14 }, { 0: 14, 6: 12 }];
export function kit() {
  seme = 7;
  const k = {};
  k.cassa = crea(.36, a => { let f = 0; for (let i = 0; i < a.length; i++) { const t = i / SR; f += (47 + 115 * Math.exp(-t * 34)) / SR; a[i] = Math.tanh(1.5 * (Math.sin(TAU * f) * Math.exp(-t * 8.5) + .25 * caso() * Math.exp(-t * 420))) * .82; } });
  k.mani = crea(.26, a => { for (let i = 0; i < a.length; i++) { const t = i / SR; let e = Math.exp(-t * 19) * .55; for (const d of [0, .011, .023]) if (t >= d) e += Math.exp(-(t - d) * 190) * .6; a[i] = caso() * e; } banda(a, 1500, .8); for (let i = 0; i < a.length; i++) a[i] *= 1.15; });
  k.piatto = crea(.16, a => { for (let i = 0; i < a.length; i++) a[i] = caso() * Math.exp(-i / SR * 34) * .5; banda(a, 7800, .8, 'alto'); });
  for (const [n, fc] of [['avanti', 5200], ['indietro', 6700]]) k[n] = crea(.13, a => { for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = caso() * Math.min(1, t / .014) * Math.exp(-t * 30); } banda(a, fc, .9); });
  k.basso = BASSO.map(n => crea(.3, a => { armoniche(a, nota(n + 12), 9, h => (h % 2 ? 1 : .55) / h, h => 3 + h * 2.3); attacco(a, .004); for (let i = 0; i < a.length; i++) a[i] = Math.tanh(a[i] * 1.3) * .62; }));
  k.organo = ACCORDI.map(ch => crea(.46, a => { ch.forEach((n, j) => { for (const s of [.9965, 1.0035]) armoniche(a, nota(n) * s, 10, h => .125 / h ** .9, h => 5 + h * 1.7, j); }); attacco(a, .003); }));
  k.pizzico = {}; k.canto = {};
  for (const n of new Set(ACCORDI.flatMap(a => a.flatMap(v => [v, v + 12])))) k.pizzico[n] = crea(.36, a => { armoniche(a, nota(n + 12), 6, h => .3 / h ** 1.4, h => 7 + h * 3.5); attacco(a, .002); });
  for (const n of new Set(TEMA.flatMap(t => Object.values(t)))) k.canto[n] = crea(.8, a => { const w = nota(n) / SR; let f = 0; for (let i = 0; i < a.length; i++) { const t = i / SR; f += w * (1 + .005 * Math.sin(TAU * 5.4 * t) * Math.min(1, t * 4)); a[i] = (Math.sin(TAU * f) + .4 * Math.sin(TAU * 2 * f) + .16 * Math.sin(TAU * 3 * f)) * Math.min(1, t / .018) * Math.exp(-t * 3.2) * .34; } });
  const ah = f => Math.exp(-(((f - 720) / 210) ** 2)) + .55 * Math.exp(-(((f - 1150) / 230) ** 2)) + .16 * Math.exp(-(((f - 2600) / 420) ** 2)) + .05;
  k.coro = ACCORDI.map(ch => crea(2.3, a => { ch.forEach((n, j) => { for (const s of [.9955, 1, 1.0045]) armoniche(a, nota(n) * s, 14, h => .05 * ah(nota(n) * h), () => .15, j * 1.7 + s * 90); }); const L = a.length; for (let i = 0; i < L; i++) a[i] *= Math.min(1, i / (SR * .28)) * Math.min(1, (L - i) / (SR * .5)); }));
  return k;
}
export function battuta(s, suona) {
  const q = s % 16, bar = (s >> 4) % 8, c = bar % 4;
  if (q % 4 === 0) suona(0, 'cassa', null, .95);
  if ([2, 3, 6, 10, 11, 14].includes(q)) suona(1, 'basso', c, q === 3 || q === 11 ? .55 : .8);
  if ([0, 3, 6, 11, 14].includes(q)) suona(2, 'organo', c, q ? .5 : .62);
  if (q === 4 || q === 12) suona(3, 'mani', null, .62);
  if (q % 4 === 2) suona(3, 'piatto', null, .5); else if (q % 2) suona(3, 'piatto', null, .14);
  if ([0, 2, 3, 5, 7, 8, 10, 11, 13, 15].includes(q)) { const a = ACCORDI[c]; suona(4, 'pizzico', a[(q * 3 + bar) % 4] + (q % 5 === 0 ? 12 : 0), q % 4 ? .34 : .46); }
  if (q === 0) suona(5, 'coro', c, .8);
  if (q in TEMA[bar]) suona(6, 'canto', TEMA[bar][q], .72);
}

let pronti = null; const suoni = () => pronti ||= kit();
export const prepara = () => { try { const w = new Worker(new URL('./suoni.js', import.meta.url), { type: 'module' }); w.onmessage = e => { pronti ||= e.data; w.terminate(); }; w.onerror = e => { e.preventDefault(); w.terminate(); }; } catch { (window.requestIdleCallback || (f => setTimeout(f, 600)))(suoni); } };
export const Musica = {
  ctx: null, strati: 0, bpm: 132, passo: 0, sulBattito: null,
  apri() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      try { navigator.audioSession.type = 'playback'; } catch {}
      const c = this.ctx = new AC(), g = v => { const n = c.createGain(); n.gain.value = v; return n; };
      const buf = a => { const b = c.createBuffer(1, a.length, SR); b.copyToChannel(a, 0); return b; }, k = suoni(); this.k = {};
      for (const n in k) this.k[n] = k[n] instanceof Float32Array ? buf(k[n]) : Object.fromEntries(Object.entries(k[n]).map(([i, a]) => [i, buf(a)]));
      this.uscita = g(.8); this.porta = c.createBiquadFilter(); this.porta.type = 'lowpass'; this.porta.frequency.value = 16000; this.porta.Q.value = .4;
      const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 8; lim.attack.value = .003; lim.release.value = .12;
      this.porta.connect(this.uscita); this.uscita.connect(lim); lim.connect(c.destination); this.davanti = g(1); this.davanti.connect(lim);
      this.pompa = g(1); this.pompa.connect(this.porta);
      const ir = c.createBuffer(2, c.sampleRate * 1.5 | 0, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; }
      const stanza = c.createConvolver(); stanza.buffer = ir; this.eco = g(.16); this.eco.connect(stanza); stanza.connect(this.porta);
      this.canali = Array.from({ length: 7 }, (_, i) => { const n = g(0); n.connect(i === 0 || i === 3 ? this.porta : this.pompa); if (i > 1) n.connect(this.eco); return n; });
      this.shaker = g(.5); this.shaker.connect(this.porta);
    }
    this.ctx.resume?.()?.catch?.(() => {});
    return true;
  },
  colpo(dest, buf, vol, t) { const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; g.gain.value = vol; s.connect(g); g.connect(dest); s.start(t); },
  spazzola(verso, forza) { if (this.timer && this.ctx.state === 'running') this.colpo(this.shaker, this.k[verso], Math.min(1, .25 + forza), this.ctx.currentTime); },
  parti() {
    if (!this.apri()) return false; clearInterval(this.timer); this.passo = 0; let t = this.ctx.currentTime + .06; this.quando = [];
    const gira = () => {
      if (t < this.ctx.currentTime - .2) t = this.ctx.currentTime + .05;
      while (t < this.ctx.currentTime + .16) {
        const s = this.passo, d = 15 / this.bpm, x = t + (s % 2 ? d * .1 : 0);
        battuta(s, (i, n, v, vol) => this.colpo(this.canali[i], v === null ? this.k[n] : this.k[n][v], vol, x));
        if (s % 4 === 0) { const g = this.pompa.gain; g.setValueAtTime(this.strati > 0 ? .38 : 1, t); g.linearRampToValueAtTime(1, t + d * 2.6); this.quando.push([t, s]); }
        this.passo = (s + 1) % 128; t += d;
      }
      while (this.quando.length && this.quando[0][0] <= this.ctx.currentTime) this.sulBattito?.(this.quando.shift()[1]);
    };
    gira(); this.timer = setInterval(gira, 40); return true;
  },
  livello(n) { this.strati = n; if (this.ctx) this.canali.forEach((g, i) => g.gain.setTargetAtTime(i < n ? 1 : 0, this.ctx.currentTime, .12)); },
  canale(i, si) { this.strati = Math.max(this.strati, 1); if (this.ctx) this.canali[i].gain.setTargetAtTime(si ? 1 : 0, this.ctx.currentTime, .1); },
  tonfo() { if (this.ctx) { this.colpo(this.uscita, this.k.cassa, .5, this.ctx.currentTime); this.colpo(this.uscita, this.k.mani, .12, this.ctx.currentTime + .02); } },
  frasi: {}, turno: 0, parla: null,
  frase(k) { return this.frasi[k] ||= fetch(`voce/${T.lingua}_${k}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => new Promise((si, no) => this.ctx.decodeAudioData(b, si, no))).catch(() => { delete this.frasi[k]; return null; }); },
  async di(k) {
    this.zitta(); if (!this.ctx) return; const mio = ++this.turno, buf = await this.frase(k); if (!buf || mio !== this.turno || this.ctx.state !== 'running') return;
    const s = this.parla = this.ctx.createBufferSource(); s.buffer = buf; s.connect(this.davanti); this.abbassa(true); s.onended = () => { if (this.parla === s) { this.parla = null; this.abbassa(false); } }; s.start(this.ctx.currentTime + .1); this.detta = k;
  },
  zitta() { this.turno++; const s = this.parla; this.parla = null; if (s) { try { s.stop(); } catch {} this.abbassa(false); } },
  abbassa(si) { if (this.ctx) this.uscita.gain.setTargetAtTime(si ? .26 : .8, this.ctx.currentTime, .09); },
  chiudiPorta(si) { if (this.ctx) this.porta.frequency.setTargetAtTime(si ? 240 : 16000, this.ctx.currentTime, si ? .07 : .22); },
  ferma() { clearInterval(this.timer); this.timer = 0; if (this.ctx) this.livello(0); }
};
