const VS = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
const FS = `precision highp float; uniform vec2 m, d; uniform float t, luce, onda;
vec2 dado(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float rete(vec2 p, float t) {
  p += .22 * sin(p.yx * 2.1 + t * vec2(.9, -.7)) + .1 * sin(p.yx * 4.7 - t * vec2(1.1, .8)); vec2 n = floor(p), f = fract(p); float a = 9., b = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), o = .5 + .42 * sin(t + 6.2831 * dado(n + g)); float d = length(g + o - f); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return b - a;
}
void main() {
  vec2 u = gl_FragCoord.xy / d, q = (gl_FragCoord.xy - .5 * d) / min(d.x, d.y), c = q - m; float r = length(c);
  q += c / (r + .15) * sin(r * 30. - t * 9.) * exp(-r * 5.) * .03 * onda;
  float a = rete(q * 3.2, t * .55), b = rete(q * 5.1 + 7., t * .7), l = exp(-a * 15.) * .8 + exp(-a * 4.5) * .22 + exp(-b * 17.) * .34;
  vec3 fondo = mix(vec3(.016, .315, .76), vec3(.035, .43, .90), clamp(u.y * .8 + luce * .35, 0., 1.));
  gl_FragColor = vec4(fondo + vec3(.13, .34, .20) * l * (.42 + .26 * luce) * (.45 + .55 * u.y), 1.);
}`;
export function creaAcqua(tela) {
  const g = tela.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!g) return null;
  const s = (tipo, src) => { const o = g.createShader(tipo); g.shaderSource(o, src); g.compileShader(o); return o; }, pr = g.createProgram();
  g.attachShader(pr, s(g.VERTEX_SHADER, VS)); g.attachShader(pr, s(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) { console.error('acqua', g.getProgramInfoLog(pr)); return null; } g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(pr, 'p'), 2, g.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['m', 'd', 't', 'luce', 'onda'].map(n => [n, g.getUniformLocation(pr, n)]));
  return { misure(w, h) { const k = Math.min(.8, 900 / Math.max(w, h)); tela.width = w * k | 0; tela.height = h * k | 0; g.viewport(0, 0, tela.width, tela.height); },
    disegna(t, mx, my, luce, onda) { const a = tela.width, b = tela.height, k = Math.min(a, b); g.uniform2f(U.d, a, b); g.uniform2f(U.m, (mx - .5) * a / k, (.5 - my) * b / k); g.uniform1f(U.t, t); g.uniform1f(U.luce, luce); g.uniform1f(U.onda, onda); g.drawArrays(g.TRIANGLES, 0, 3); } };
}
