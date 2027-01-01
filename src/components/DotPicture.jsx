import { useEffect, useRef, useState } from 'react';

const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
const FRAG = `
precision highp float;
uniform sampler2D a, b;
uniform vec2 res, spanA, spanB, midA, midB;
uniform float mixv, cell, reach, shape, ink, top;
uniform vec3 ground;
uniform vec3 pts[4];
vec3 look(sampler2D s, vec2 px, vec2 span, vec2 c) {
  return texture2D(s, c + vec2(px.x / res.x - .5, .5 - px.y / res.y) * span).rgb;
}
/* 0 round, 1 square, 2 diamond, 3 plus */
float far(vec2 d) {
  d = abs(d);
  if (shape < .5) return length(d);
  if (shape < 1.5) return max(d.x, d.y) * 1.12;
  if (shape < 2.5) return (d.x + d.y) * .8;
  return max(max(d.x, d.y) * .9, min(d.x, d.y) * 2.6);
}
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 mid = (floor(px / cell) + .5) * cell;
  float m = clamp(mixv * 1.7 - mid.x / res.x * .7, 0., 1.);
  bool second = m > .5;
  float swap = abs(m * 2. - 1.);
  vec3 tone = second ? look(b, mid, spanB, midB) : look(a, mid, spanA, midA);
  vec3 real = second ? look(b, px, spanB, midB) : look(a, px, spanA, midA);
  float clear = 0.;
  for (int i = 0; i < 4; i++) clear = max(clear, pts[i].z * (1. - smoothstep(.3, 1., distance(mid, pts[i].xy) / reach)));
  clear *= swap;
  float light = dot(tone, vec3(.3, .59, .11));
  light = mix(light, 1. - light, ink);
  float r = cell * (mix(.12, .5, pow(light, .55)) + clear * (shape > 2.5 ? 1.2 : .7)) * swap;
  float dotv = 1. - smoothstep(r - 1., r + .6, far(px - mid));
  vec3 col = mix(tone * 1.15 + .02, real, smoothstep(.1, .8, clear));
  float shade = mix(.42, 1., smoothstep(0., .62, px.x / res.x));
  shade *= mix(.16, .9, smoothstep(.12, .62, px.y / res.y)) * mix(1., mix(1., .3, smoothstep(.84, .95, px.y / res.y)), top);
  shade *= mix(smoothstep(.02 + .14 * ink, .46 + .12 * ink, px.y / res.y) * mix(1., mix(.55, 1., smoothstep(.1, .55, px.x / res.x)), ink), 1., top);
  gl_FragColor = vec4(mix(ground, col, dotv * mix(shade, 1., clear * .12 * top)), 1.);
}`;

const loadImage = (src) => new Promise((ok, no) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = no;
  i.src = src;
});

/* A photograph drawn as dots. Near the cursor the dots grow until the real picture shows.
   Changing `index` turns one picture into the next. Draws only when something moves. */
const STAGE = { ground: [0.035, 0.043, 0.055], shape: 0, ink: 0, top: 1 };

export default function DotPicture({ photos, index = 0, style = STAGE }) {
  const ref = useRef(null);
  const api = useRef(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) {
      setPlain(true);
      return undefined;
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prog = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, text);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setPlain(true);
      return undefined;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(prog, n);
    const loc = { res: u('res'), spanA: u('spanA'), spanB: u('spanB'), midA: u('midA'), midB: u('midB'), mixv: u('mixv'), cell: u('cell'), reach: u('reach'), pts: u('pts') };
    gl.uniform1i(u('a'), 0);
    gl.uniform1i(u('b'), 1);
    gl.uniform3fv(u('ground'), style.ground);
    gl.uniform1f(u('shape'), style.shape);
    gl.uniform1f(u('ink'), style.ink);
    gl.uniform1f(u('top'), style.top);

    const pics = [];
    let dpr = 1;
    let from = 0;
    let to = 0;
    let start = 0;
    let raf = 0;
    let alive = true;
    let mouse = null;
    const pts = Array.from({ length: 4 }, () => ({ x: 0, y: 0, z: 0 }));

    const fetchPic = (i) => (pics[i] ||= loadImage(photos[i].src).then((img) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      pics[i].ready = { tex, w: img.naturalWidth, h: img.naturalHeight };
      return pics[i].ready;
    }));

    /* Crop each picture so its subject lands beside the headline, or above it on a phone. */
    const frame = (i) => {
      const { w, h } = pics[i].ready;
      const wide = canvas.clientWidth > 800;
      const k = Math.max(canvas.width / w, canvas.height / h) * (wide ? 1.3 : photos[i].phoneZoom || 1);
      const span = [canvas.width / (w * k), canvas.height / (h * k)];
      const spot = wide ? [0.7, 0.36] : [0.5, 0.28];
      const mid = span.map((v, n) => Math.min(Math.max(photos[i].focus[n] - (spot[n] - 0.5) * v, v / 2), 1 - v / 2));
      return { span, mid };
    };
    const focus = () => {
      const { span, mid } = frame(to);
      const [x, y] = photos[to].focus;
      return { x: ((x - mid[0]) / span[0] + 0.5) * canvas.width, y: (0.5 - (y - mid[1]) / span[1]) * canvas.height };
    };

    const draw = (now) => {
      raf = 0;
      const A = pics[from]?.ready;
      const B = pics[to]?.ready;
      if (!alive || !A || !B) return;
      const t = from === to || still ? 1 : Math.min((now - start) / 1300, 1);
      const goal = mouse || focus();
      let busy = t < 1;
      pts.forEach((p, i) => {
        const lead = i ? pts[i - 1] : goal;
        const ease = still ? 1 : i ? 0.16 : 0.13;
        p.x += (lead.x - p.x) * ease;
        p.y += (lead.y - p.y) * ease;
        p.z += ((i ? 0.8 - i * 0.18 : 1) - p.z) * (still ? 1 : 0.05);
        if (Math.hypot(lead.x - p.x, lead.y - p.y) > 0.5 || (i === 0 && p.z < 0.99)) busy = true;
      });
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, A.tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, B.tex);
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      const fa = frame(from);
      const fb = frame(to);
      gl.uniform2fv(loc.spanA, fa.span);
      gl.uniform2fv(loc.midA, fa.mid);
      gl.uniform2fv(loc.spanB, fb.span);
      gl.uniform2fv(loc.midB, fb.mid);
      gl.uniform1f(loc.mixv, t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
      const small = canvas.clientWidth < 700;
      gl.uniform1f(loc.cell, (small ? 7 : 10) * dpr);
      gl.uniform1f(loc.reach, (small ? 190 : 330) * dpr);
      gl.uniform3fv(loc.pts, pts.flatMap((p) => [p.x, p.y, p.z]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (t === 1) from = to;
      if (busy) raf = requestAnimationFrame(draw);
    };
    const wake = () => { raf ||= requestAnimationFrame(draw); };

    api.current = (i) => {
      fetchPic(i).then(() => {
        if (!alive || i === to) return;
        from = to;
        to = i;
        start = performance.now();
        wake();
      });
    };

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      wake();
    };
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const stage = canvas.parentElement;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      mouse = { x: (e.clientX - r.left) * dpr, y: (r.bottom - e.clientY) * dpr };
      wake();
    };
    const leave = () => {
      mouse = null;
      wake();
    };
    stage.addEventListener('pointermove', move, { passive: true });
    stage.addEventListener('pointerleave', leave);

    fetchPic(0).then(() => {
      if (!alive) return;
      const f = focus();
      pts.forEach((p) => Object.assign(p, f));
      wake();
      photos.forEach((_, i) => fetchPic(i).catch(() => {}));
    }).catch(() => setPlain(true));

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, [photos, style]);

  useEffect(() => { api.current?.(index); }, [index]);

  return plain
    ? <img className="stage-pic stage-plain" src={photos[index].src} alt="" />
    : <canvas ref={ref} className="stage-pic" aria-hidden="true" />;
}
