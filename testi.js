export const T = JSON.parse(document.getElementById('testi').textContent), NOMI = T.zone.map(z => z.replace('|', T.sep));
const ultima = {};
export function versione(k) { const v = [k, k + '2', k + '3'].filter(x => T.voce[x]); if (v.length < 2 || k === 'dentro' || k === 'mastichi' || k === 'zona') return k; const altre = v.filter(x => x !== ultima[k]); return ultima[k] = altre[Math.random() * altre.length | 0]; }
