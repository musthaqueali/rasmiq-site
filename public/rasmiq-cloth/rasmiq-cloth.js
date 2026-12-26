/* <rasmiq-cloth images="a.jpg,b.jpg" direction="down|up"></rasmiq-cloth>
   Waving poster sheets driven by scroll and pointer. No libraries. Transparent background. */
(() => {
const VS = `attribute vec2 p; varying vec2 v; varying float s;
uniform vec2 res, c, size; uniform float t, rot, phase, amp, depth;
void main(){
  v = p;
  vec2 q = (p - .5) * size;
  float a = p.x*5.0 + t*1.6 + phase, b = p.y*4.0 - t*1.2 + phase*1.7;
  float free = .35 + .65*p.y;                       /* lower edge moves more */
  float z = (sin(a) + .6*sin(b)) * amp * free;
  s = (cos(a)*.7 + cos(b)*.45) * free * min(amp*14.0, 1.0);
  q.x += sin(b)*amp*size.x*.35*free;
  q.y += sin(a)*amp*size.y*.18;
  q = mat2(cos(rot), sin(rot), -sin(rot), cos(rot)) * q;
  q *= 1.0 + z*.9;                                  /* fake perspective */
  vec2 n = (c + q) / res * 2.0 - 1.0;
  gl_Position = vec4(n.x, -n.y, depth - z*.02, 1.0);
}`;
const FS = `precision mediump float; varying vec2 v; varying float s; uniform sampler2D tex;
void main(){ vec3 col = texture2D(tex, v).rgb; gl_FragColor = vec4(col * (1.0 + s*.16), 1.0); }`;

class RasmiqCloth extends HTMLElement {
  connectedCallback() {
    if (this.cv) return;
    this.style.cssText += ';display:block;position:relative;width:100%;height:var(--cloth-height,80vh);overflow:hidden';
    this.setAttribute('aria-hidden', 'true');
    const cv = this.cv = document.createElement('canvas');
    cv.style.cssText = 'width:100%;height:100%;display:block';
    this.appendChild(cv);
    const urls = (this.getAttribute('images') || '').split(',').map(u => u.trim()).filter(Boolean);
    const gl = cv.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) { this.fallback(urls); return; }
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr); gl.useProgram(pr);
    const N = 36, pts = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++)
      for (const [i, j] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]) pts.push((x+i)/N, (y+j)/N);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const n of ['res','c','size','t','rot','phase','amp','depth']) U[n] = gl.getUniformLocation(pr, n);
    const sheets = urls.map(url => {
      const s = { tex: gl.createTexture(), ready: false }, img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, s.tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]])
          gl.texParameteri(gl.TEXTURE_2D, k, val);
        s.ready = true; this.draw && this.draw(performance.now());
      };
      img.src = url; return s;
    });
    gl.enable(gl.DEPTH_TEST);
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const up = this.getAttribute('direction') === 'up';
    let mx = 0, my = 0, ex = 0, ey = 0, prog = .5, visible = false, raf = 0;
    this.onMove = e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
    addEventListener('pointermove', this.onMove, { passive: true });
    this.draw = now => {
      const r = this.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      const W = r.width, H = r.height;
      if (cv.width !== Math.round(W*d) || cv.height !== Math.round(H*d)) { cv.width = Math.round(W*d); cv.height = Math.round(H*d); }
      gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const calm = still.matches;
      const target = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + H)));
      prog = calm ? .5 : prog + (target - prog) * .08; ex += (mx - ex) * .05; ey += (my - ey) * .05;
      const h = Math.min(H * .58, W * .62), w = h * .8, n = sheets.length, spread = .55 + prog * .9;
      sheets.forEach((s, i) => {
        if (!s.ready) return;
        const k = i - (n - 1) / 2, dir = up ? -1 : 1;
        gl.bindTexture(gl.TEXTURE_2D, s.tex);
        gl.uniform2f(U.res, W, H); gl.uniform2f(U.size, w, h);
        gl.uniform2f(U.c, W/2 + k*w*.36*spread + (calm ? 0 : ex*(20 + i*14)),
                          H/2 + dir*k*h*.14*spread + dir*(.5 - prog)*H*.25 + (calm ? 0 : ey*(16 + i*10)));
        gl.uniform1f(U.t, calm ? 0 : now / 1000);
        gl.uniform1f(U.rot, dir * (k*.07 + (prog - .5)*.18));
        gl.uniform1f(U.phase, i * 1.9);
        gl.uniform1f(U.amp, calm ? 0 : .045 + Math.abs(target - prog) * .12);
        gl.uniform1f(U.depth, .5 - i * .1);
        gl.drawArrays(gl.TRIANGLES, 0, pts.length / 2);
      });
    };
    const loop = now => { this.draw(now); raf = visible && !still.matches ? requestAnimationFrame(loop) : 0; };
    this.io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); });
    this.io.observe(this);
    this.stop = () => cancelAnimationFrame(raf);
  }
  fallback(urls) {
    this.cv.remove();
    if (urls[0]) { const i = new Image(); i.src = urls[0]; i.alt = ''; i.style.cssText = 'height:100%;display:block;margin:auto'; this.appendChild(i); }
  }
  disconnectedCallback() { this.io && this.io.disconnect(); this.stop && this.stop(); removeEventListener('pointermove', this.onMove); this.cv && this.cv.remove(); this.cv = null; }
}
customElements.get('rasmiq-cloth') || customElements.define('rasmiq-cloth', RasmiqCloth);
})();
