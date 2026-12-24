const L = 1344, A = 768;
const VS = '#version 300 es\nin vec2 p; out vec2 u; void main() { u = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }';
const FS = `#version 300 es
precision highp float; in vec2 u; out vec4 esce;
uniform sampler2D foto, prof, ui; uniform vec4 vista; uniform vec2 para; uniform float t, conUi; uniform mat3 H;
uniform sampler2D vapore; uniform vec3 nebbia; uniform float conVapore, bordo, cima; uniform vec2 passo; uniform float corpo;
float dado(vec2 p) { vec3 k = fract(p.xyx * .1031); k += dot(k, k.yzx + 33.33); return fract((k.x + k.y) * k.z); }
float nube(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(dado(i), dado(i + vec2(1, 0)), f.x), mix(dado(i + vec2(0, 1)), dado(i + 1.), f.x), f.y); }
void main() {
  vec2 q0 = vista.xy + vec2(u.x, 1. - u.y) * vista.zw, dim = vec2(${L}., ${A}.), q = q0 - para * (texture(prof, q0 / dim).r - .45);
  vec3 c = texture(foto, q / dim).rgb;
  if (conUi > .5) { vec3 h = H * vec3(q, 1.); vec2 e = h.xy / h.z; if (e.x > -.03 && e.x < 1.03 && e.y > -.03 && e.y < 1.03) { float k = smoothstep(.22, .5, c.b - c.r); vec3 v = texture(ui, clamp(e, 0., 1.)).rgb; c = mix(c, v * (.97 + .05 * (1. - e.y)), k); } }
  if (conVapore > .5) {
    vec2 v = vec2(u.x, 1. - u.y), a = v * vec2(vista.z / vista.w, 1.); float n = nube(a * 3.4 + t * .05) * .6 + nube(a * 8. - t * .07) * .4 - .5, fine = nube(gl_FragCoord.xy * .55);
    float d = max(max(nebbia.x * (1. - smoothstep(.29, .55, v.x + n * .2)), nebbia.y * smoothstep(.45, .66, v.x + n * .2)), nebbia.z * smoothstep(bordo - .075, bordo + .012, v.y + n * .035));
    d = max(d, 1. - smoothstep(cima * .72, cima * 1.75, v.y + n * cima * .55)); vec2 o = (v - vec2(.5, .5 * bordo)) * vec2(1., 1. / bordo); d = max(d, .10 + .62 * smoothstep(.34, .74, length(o) + n * .10));
    vec2 m = texture(vapore, v).rg, g = vec2(texture(vapore, v + vec2(passo.x, 0.)).r - texture(vapore, v - vec2(passo.x, 0.)).r, texture(vapore, v + vec2(0., passo.y)).r - texture(vapore, v - vec2(0., passo.y)).r);
    float lettera = smoothstep(.52, .86, m.r + (fine - .5) * .55 * m.r * (1. - m.r)), dito = smoothstep(.25, .7, m.g + (fine - .5) * .07) * (1. - smoothstep(${A}. - 60., ${A}., q.y));
    vec3 s = vec3(0.); for (int i = 0; i < 9; i++) { float k = float(i); s += textureLod(foto, (q + vec2(cos(k * 2.4), sin(k * 2.4)) * sqrt(k) * 15.) / dim, 4.).rgb; } s /= 9.;
    vec3 fumo = mix(s, vec3(.93, .972, .99), .87) + (fine - .5) * .022 + step(.985, dado(floor(gl_FragCoord.xy / 2.) + 7.)) * .05;
    float orlo = smoothstep(.02, .3, m.g) * (1. - smoothstep(.3, .75, m.g)); c = mix(c, fumo + orlo * .1, d * (1. - dito));
    float lato = smoothstep(.04, .3, m.r) * (1. - lettera), giu = dot(g, vec2(.3, .95)); c = mix(c, vec3(1.), lato * .55 * d); c -= lato * d * clamp(giu, 0., 1.) * vec3(.26, .19, .12);
    vec2 R = passo * corpo; float su = texture(vapore, v - vec2(0., R.y * 2.2)).r, media = 0.; for (int i = 0; i < 8; i++) { float k = float(i) * .7854; media += texture(vapore, v + vec2(cos(k), sin(k)) * R * 1.7).r; } media /= 8.;
    float bordoIn = 1. - smoothstep(.62, 1., media), righe = nube(vec2(v.x * 9., (v.y + sin(v.x * 14.) * .008) * 210.)) * .65 + nube(vec2(v.x * 5., v.y * 90.)) * .35;
    vec3 nitido = texture(foto, (q + g * 22.) / dim).rgb; float lum = dot(nitido, vec3(.3, .55, .15)); vec3 vetro = mix(vec3(.015, .17, .43), vec3(.06, .40, .80), smoothstep(.18, .90, lum + (righe - .5) * .16)); vetro = mix(vetro, nitido * vec3(.34, .62, .92), .24);
    vetro = mix(vetro, fumo, smoothstep(.62, .90, righe) * .12 + bordoIn * bordoIn * .34); vetro *= 1. - (1. - smoothstep(.2, 1., su)) * .14;
    c = mix(c, vetro, lettera);
  }
  float n = fract(sin(dot(gl_FragCoord.xy + fract(t) * 91., vec2(12.9898, 78.233))) * 43758.5453); esce = vec4(c + (n - .5) * .022, 1.);
}`;
const carica = src => new Promise((si, no) => { const i = new Image(); i.onload = () => si(i); i.onerror = no; i.src = src; });
function omografia([a, b, c, d]) {
  const dx1 = b[0] - c[0], dx2 = d[0] - c[0], sx = a[0] - b[0] + c[0] - d[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], sy = a[1] - b[1] + c[1] - d[1], det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det, h = (dx1 * sy - sx * dy1) / det, m = [b[0] - a[0] + g * b[0], d[0] - a[0] + h * d[0], a[0], b[1] - a[1] + g * b[1], d[1] - a[1] + h * d[1], a[1], g, h, 1];
  const [A, B, C, D, E, F, G, HH, I] = m, z = A * (E * I - F * HH) - B * (D * I - F * G) + C * (D * HH - E * G);
  const v = [E * I - F * HH, C * HH - B * I, B * F - C * E, F * G - D * I, A * I - C * G, C * D - A * F, D * HH - E * G, B * G - A * HH, A * E - B * D].map(x => x / z);
  return [v[0], v[3], v[6], v[1], v[4], v[7], v[2], v[5], v[8]];
}
export async function creaScena(tela, { foto, prof, schermo, ui, vapore }) {
  const g = tela.getContext('webgl2', { antialias: false, alpha: false }); if (!g) return null;
  const s = (k, src) => { const o = g.createShader(k); g.shaderSource(o, src); g.compileShader(o); return o; }, pr = g.createProgram();
  g.attachShader(pr, s(g.VERTEX_SHADER, VS)); g.attachShader(pr, s(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) { console.error('scena', g.getProgramInfoLog(pr)); return null; } g.useProgram(pr);
  const [a, b] = await Promise.all([foto, prof].map(carica));
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const lp = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(lp); g.vertexAttribPointer(lp, 2, g.FLOAT, false, 0, 0);
  const U = n => g.getUniformLocation(pr, n), tex = (n, im) => { const x = g.createTexture(); g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, x); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); };
  tex(0, a); tex(1, b); if (ui) tex(2, ui); if (vapore) { tex(3, vapore); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); } g.uniform1f(U('conVapore'), vapore ? 1 : 0); ['foto', 'prof', 'ui', 'vapore'].forEach((n, i) => g.uniform1i(U(n), i)); g.uniform1f(U('conUi'), ui ? 1 : 0); if (schermo) g.uniformMatrix3fv(U('H'), false, omografia(schermo));
  const V = Object.fromEntries(['vista', 'para', 't', 'nebbia', 'bordo', 'cima', 'passo', 'corpo'].map(n => [n, U(n)]));
  return {
    misure(l, h) { const r = Math.min(2, devicePixelRatio || 1, 2200 / Math.max(l, h)); tela.width = l * r | 0; tela.height = h * r | 0; g.viewport(0, 0, tela.width, tela.height); },
    spessore(k) { g.uniform1f(V.corpo, k); },
    aggiornaUi(c) { g.activeTexture(g.TEXTURE2); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c); g.generateMipmap(g.TEXTURE_2D); },
    appanna(c) { g.activeTexture(g.TEXTURE3); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c); g.uniform2f(V.passo, 1.6 / c.width, 1.6 / c.height); },
    disegna({ x, y, h, ax = .5, ay = .5, para = [0, 0], t = 0, nebbia = [0, 0, 0], bordo = 1, cima = 0 }) {
      const r = tela.width / tela.height, m = 7; h = Math.min(h, (A - 2 * m) / bordo, (L - 2 * m) / r); const l = h * r, x0 = Math.max(m, Math.min(L - m - l, x - l * ax)), y0 = Math.max(m, Math.min(A - m - h * bordo, y - h * ay)); g.uniform3fv(V.nebbia, nebbia); g.uniform1f(V.bordo, bordo); g.uniform1f(V.cima, cima);
      g.uniform4f(V.vista, x0, y0, l, h); g.uniform2f(V.para, para[0], para[1]); g.uniform1f(V.t, t); g.drawArrays(g.TRIANGLES, 0, 3); return { x0, y0, l, h };
    } };
}
