/* <rasmiq-cloth images="a.jpg,b.jpg" direction="down|up"></rasmiq-cloth>
   Smooth floating poster cloth sheets inspired by slsh.studio.
   - Broad, low-frequency silk wave at rest (keeps typography crisp & edges even).
   - Smooth hover parallax with NO accidental creasing.
   - Interactive press-and-drag cloth pulling with Laplacian neighbor drape + soft clamp.
   - Critically-damped spring-back returns every sheet evenly to rest on release.
   - Quick tap/click triggers a gentle silk ripple (never stuck folded/uneven).
   - Zero libraries. Transparent background. Respects prefers-reduced-motion. */
(() => {
  const VS = `
    attribute vec2 aPos;
    attribute vec2 aUV;
    attribute float aShade;
    varying vec2 vUV;
    varying float vShade;
    uniform vec2 uRes;
    void main() {
      vUV = aUV;
      vShade = aShade;
      vec2 clip = (aPos / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }
  `;

  const FS_SHEET = `
    precision mediump float;
    varying vec2 vUV;
    varying float vShade;
    uniform sampler2D uTex;
    void main() {
      vec3 col = texture2D(uTex, vUV).rgb;
      col *= vShade;
      vec2 edge = min(vUV, 1.0 - vUV);
      float aa = smoothstep(0.0, 0.006, edge.x) * smoothstep(0.0, 0.005, edge.y);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), aa);
    }
  `;

  const FS_SHADOW = `
    precision mediump float;
    varying vec2 vUV;
    varying float vShade;
    void main() {
      vec2 edge = min(vUV, 1.0 - vUV);
      float soft = smoothstep(0.0, 0.11, edge.x) * smoothstep(0.0, 0.11, edge.y);
      gl_FragColor = vec4(0.05, 0.05, 0.04, 0.08 * soft);
    }
  `;

  const NX = 22;
  const NY = 26;
  const COLS = NX + 1;
  const ROWS = NY + 1;
  const VERTS = COLS * ROWS;
  const FLOATS_PER_VERT = 5; // x, y, u, v, shade

  function buildIndices() {
    const idx = new Uint16Array(NX * NY * 6);
    let p = 0;
    for (let y = 0; y < NY; y++) {
      for (let x = 0; x < NX; x++) {
        const a = y * COLS + x;
        const b = a + 1;
        const c = a + COLS;
        const d = c + 1;
        idx[p++] = a; idx[p++] = c; idx[p++] = b;
        idx[p++] = b; idx[p++] = c; idx[p++] = d;
      }
    }
    return idx;
  }

  function softClamp(val, max) {
    // Smooth saturation so sheets never tear, invert, or crease violently
    if (max <= 0) return 0;
    const x = val / max;
    return max * (x / Math.sqrt(1 + x * x));
  }

  function compileProgram(gl, vsSrc, fsSrc) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    return prog;
  }

  class RasmiqCloth extends HTMLElement {
    connectedCallback() {
      if (this.cv) return;
      this.style.cssText += ';display:block;position:relative;z-index:20;width:100%;height:var(--cloth-height,80vh);overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none';
      this.setAttribute('aria-hidden', 'true');

      const cv = (this.cv = document.createElement('canvas'));
      cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y';
      this.appendChild(cv);

      const urls = (this.getAttribute('images') || '')
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean);

      const gl = cv.getContext('webgl', {
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
      });
      if (!gl) {
        this.fallback(urls);
        return;
      }

      const prSheet = compileProgram(gl, VS, FS_SHEET);
      const prShadow = compileProgram(gl, VS, FS_SHADOW);

      const vbo = gl.createBuffer();
      const ibo = gl.createBuffer();
      const indices = buildIndices();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

      const sheetData = new Float32Array(VERTS * FLOATS_PER_VERT);
      const shadowData = new Float32Array(VERTS * FLOATS_PER_VERT);

      const locs = (pr) => ({
        aPos: gl.getAttribLocation(pr, 'aPos'),
        aUV: gl.getAttribLocation(pr, 'aUV'),
        aShade: gl.getAttribLocation(pr, 'aShade'),
        uRes: gl.getUniformLocation(pr, 'uRes'),
        uTex: gl.getUniformLocation(pr, 'uTex'),
      });
      const LSheet = locs(prSheet);
      const LShadow = locs(prShadow);

      gl.disable(gl.DEPTH_TEST); // Strictly painter's order back-to-front: zero z-fighting
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      const sheets = urls.map((url, idx) => {
        const s = {
          tex: gl.createTexture(),
          ready: false,
          aspect: 0.8,
          phase: idx * 1.65,
          // Spring displacement arrays (normalized to sheet size)
          dx: new Float32Array(VERTS),
          dy: new Float32Array(VERTS),
          dz: new Float32Array(VERTS),
          vx: new Float32Array(VERTS),
          vy: new Float32Array(VERTS),
          vz: new Float32Array(VERTS),
          // Smooth Laplacian scratch buffers
          tmpX: new Float32Array(VERTS),
          tmpY: new Float32Array(VERTS),
          tmpZ: new Float32Array(VERTS),
          // World-space surface z cache for smooth normal lighting
          surfZ: new Float32Array(VERTS),
          // Tap ripple queue
          ripples: [],
          // Computed placement (updated every frame for accurate hit-testing)
          cx: 0, cy: 0, w: 0, h: 0, rot: 0,
        };
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          gl.bindTexture(gl.TEXTURE_2D, s.tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          if (img.naturalWidth && img.naturalHeight) {
            s.aspect = img.naturalWidth / img.naturalHeight;
          }
          s.ready = true;
          this.renderFrame && this.renderFrame(performance.now(), 0.016);
        };
        img.src = url;
        return s;
      });

      const still = matchMedia('(prefers-reduced-motion: reduce)');
      const up = this.getAttribute('direction') === 'up';

      let mx = 0, my = 0, ex = 0, ey = 0;
      let prog = 0.5;
      let lastNow = performance.now();
      let visible = false;
      let raf = 0;

      // Interactive drag state (one sheet at a time, released cleanly always)
      let drag = null; // { sheet, gu, gv, startX, startY, px, py, moved, pointerId }

      const toLocalUV = (s, lx, ly) => {
        const dx = lx - s.cx;
        const dy = ly - s.cy;
        const cos = Math.cos(-s.rot);
        const sin = Math.sin(-s.rot);
        const rx = dx * cos - dy * sin;
        const ry = dx * sin + dy * cos;
        return {
          u: rx / s.w + 0.5,
          v: ry / s.h + 0.5,
          rx,
          ry,
        };
      };

      const hitTest = (lx, ly) => {
        // Test front-to-back so topmost sheet captures hover/drag
        for (let i = sheets.length - 1; i >= 0; i--) {
          const s = sheets[i];
          if (!s.ready || !s.w || !s.h) continue;
          const uv = toLocalUV(s, lx, ly);
          if (uv.u >= 0 && uv.u <= 1 && uv.v >= 0 && uv.v <= 1) {
            return { sheet: s, u: uv.u, v: uv.v };
          }
        }
        return null;
      };

      this.onWinMove = (e) => {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      };

      const onPointerMove = (e) => {
        if (still.matches) return;
        const r = cv.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;

        if (drag && drag.pointerId === e.pointerId) {
          drag.px = lx;
          drag.py = ly;
          if (!drag.moved && Math.hypot(lx - drag.startX, ly - drag.startY) > 6) {
            drag.moved = true;
          }
          cv.style.cursor = 'grabbing';
          return;
        }

        if (e.pointerType === 'mouse') {
          const hit = hitTest(lx, ly);
          cv.style.cursor = hit ? 'grab' : '';
        }
      };

      const onPointerDown = (e) => {
        if (still.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
        const r = cv.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;
        const hit = hitTest(lx, ly);
        if (!hit) return;

        drag = {
          sheet: hit.sheet,
          gu: hit.u,
          gv: hit.v,
          startX: lx,
          startY: ly,
          px: lx,
          py: ly,
          moved: false,
          pointerId: e.pointerId,
        };
        if (e.pointerType === 'mouse') {
          cv.style.cursor = 'grabbing';
        }
        try { cv.setPointerCapture(e.pointerId); } catch {}
      };

      const endDrag = (e) => {
        if (!drag) return;
        const finished = drag;
        drag = null;
        if (cv.hasPointerCapture && e && e.pointerId !== undefined) {
          try {
            if (cv.hasPointerCapture(e.pointerId)) cv.releasePointerCapture(e.pointerId);
          } catch {}
        }
        // Quick tap/click launches a subtle silk ripple instead of leaving any crease
        if (!finished.moved && !still.matches) {
          finished.sheet.ripples.push({
            u: finished.gu,
            v: finished.gv,
            t0: performance.now(),
          });
          if (finished.sheet.ripples.length > 3) finished.sheet.ripples.shift();
        }
        if (e && e.pointerType === 'mouse') {
          const r = cv.getBoundingClientRect();
          const hit = hitTest(e.clientX - r.left, e.clientY - r.top);
          cv.style.cursor = hit ? 'grab' : '';
        } else {
          cv.style.cursor = '';
        }
      };

      const onBlur = () => endDrag(null);

      addEventListener('pointermove', this.onWinMove, { passive: true });
      addEventListener('blur', onBlur);
      cv.addEventListener('pointermove', onPointerMove, { passive: true });
      cv.addEventListener('pointerdown', onPointerDown);
      cv.addEventListener('pointerup', endDrag);
      cv.addEventListener('pointercancel', endDrag);

      this.cleanListeners = () => {
        removeEventListener('pointermove', this.onWinMove);
        removeEventListener('blur', onBlur);
        cv.removeEventListener('pointermove', onPointerMove);
        cv.removeEventListener('pointerdown', onPointerDown);
        cv.removeEventListener('pointerup', endDrag);
        cv.removeEventListener('pointercancel', endDrag);
      };

      const bindAttribs = (L) => {
        const stride = FLOATS_PER_VERT * 4;
        gl.enableVertexAttribArray(L.aPos);
        gl.vertexAttribPointer(L.aPos, 2, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(L.aUV);
        gl.vertexAttribPointer(L.aUV, 2, gl.FLOAT, false, stride, 8);
        gl.enableVertexAttribArray(L.aShade);
        gl.vertexAttribPointer(L.aShade, 1, gl.FLOAT, false, stride, 16);
      };

      this.renderFrame = (now, dt) => {
        const r = this.getBoundingClientRect();
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const W = r.width;
        const H = r.height;
        if (W <= 0 || H <= 0) return;

        const targetW = Math.round(W * dpr);
        const targetH = Math.round(H * dpr);
        if (cv.width !== targetW || cv.height !== targetH) {
          cv.width = targetW;
          cv.height = targetH;
        }

        gl.viewport(0, 0, cv.width, cv.height);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const calm = still.matches;
        const scrollTarget = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + H)));
        const prevProg = prog;
        prog = calm ? 0.5 : prog + (scrollTarget - prog) * Math.min(1, dt * 4.5);
        const scrollSpeed = Math.min(1, Math.abs(prog - prevProg) * 18);

        ex += (mx - ex) * Math.min(1, dt * 3.5);
        ey += (my - ey) * Math.min(1, dt * 3.5);

        const tSec = calm ? 0 : now / 1000;
        const baseH = Math.min(H * 0.56, W * 0.48);
        const n = sheets.length;
        const spread = 0.72 + prog * 0.34;
        const dir = up ? -1 : 1;

        // Damped spring constants (critically-damped feel: smooth, zero jitter)
        const stiffness = 46.0;
        const damping = 11.8;

        for (let i = 0; i < n; i++) {
          const s = sheets[i];
          if (!s.ready) continue;

          const h = baseH;
          const w = h * s.aspect;
          const k = i - (n - 1) / 2;

          // Balanced spacing so each poster sits clearly & stays framed below sticky header
          s.w = w;
          s.h = h;
          s.cx =
            W * 0.5 +
            k * w * 0.44 * spread +
            (calm ? 0 : ex * (12 + i * 7));
          s.cy =
            H * 0.54 +
            dir * k * h * 0.085 * spread +
            dir * (0.5 - prog) * H * 0.14 +
            (calm ? 0 : ey * (8 + i * 5));
          s.rot = calm ? dir * k * 0.04 : dir * (k * 0.042 + (prog - 0.5) * 0.065);

          // Prune finished ripples (> 1.2s)
          for (let ri = s.ripples.length - 1; ri >= 0; ri--) {
            if (now - s.ripples[ri].t0 > 1200) s.ripples.splice(ri, 1);
          }

          // Compute drag pull target in sheet-local normalized coordinates
          let isDragged = false;
          let pullX = 0, pullY = 0, gu = 0, gv = 0;
          if (!calm && drag && drag.moved && drag.sheet === s) {
            isDragged = true;
            gu = drag.gu;
            gv = drag.gv;
            const cRot = Math.cos(-s.rot);
            const sRot = Math.sin(-s.rot);
            const rawX = drag.px - drag.startX;
            const rawY = drag.py - drag.startY;
            pullX = softClamp((rawX * cRot - rawY * sRot) / w, 0.22);
            pullY = softClamp((rawX * sRot + rawY * cRot) / h, 0.20);
          }

          // Step damped spring-mesh solver
          if (!calm) {
            const dx = s.dx, dy = s.dy, dz = s.dz;
            const vx = s.vx, vy = s.vy, vz = s.vz;

            for (let y = 0; y < ROWS; y++) {
              const v = y / NY;
              // Gently stabilize top edge at rest while still allowing subtle corner pull
              const topPin = 0.28 + 0.72 * Math.min(1, v * 1.4);
              for (let x = 0; x < COLS; x++) {
                const u = x / NX;
                const idx = y * COLS + x;

                let tx = 0, ty = 0, tz = 0;
                if (isDragged) {
                  const du = u - gu;
                  const dv = v - gv;
                  const distSq = du * du + dv * dv;
                  // Broad Gaussian patch so drag drapes smoothly like silk (never a sharp spike)
                  const weight = Math.exp(-distSq / (2 * 0.30 * 0.30));
                  tx = pullX * weight;
                  ty = pullY * weight;
                  tz = 0.032 * weight + 0.012 * Math.sin(Math.sqrt(distSq) * 6.0) * weight;
                }

                // Spring acceleration toward target (0 at rest, pulled patch while dragging)
                const ax = (tx - dx[idx]) * stiffness * (isDragged ? 1.35 : 1.0) - vx[idx] * damping;
                const ay = (ty - dy[idx]) * stiffness * (isDragged ? 1.35 : 1.0) - vy[idx] * damping;
                const az = (tz - dz[idx]) * stiffness - vz[idx] * damping;

                vx[idx] += ax * dt;
                vy[idx] += ay * dt;
                vz[idx] += az * dt;

                dx[idx] = softClamp(dx[idx] + vx[idx] * dt * (isDragged ? 1 : topPin), 0.24);
                dy[idx] = softClamp(dy[idx] + vy[idx] * dt * (isDragged ? 1 : topPin), 0.22);
                dz[idx] = softClamp(dz[idx] + vz[idx] * dt, 0.065);
              }
            }

            // One smooth Laplacian neighbor relaxation pass keeps curvature silky & crease-free
            const smooth = 0.20;
            s.tmpX.set(dx);
            s.tmpY.set(dy);
            s.tmpZ.set(dz);
            for (let y = 1; y < NY; y++) {
              for (let x = 1; x < NX; x++) {
                const idx = y * COLS + x;
                dx[idx] = s.tmpX[idx] * (1 - smooth) + (s.tmpX[idx - 1] + s.tmpX[idx + 1] + s.tmpX[idx - COLS] + s.tmpX[idx + COLS]) * (smooth * 0.25);
                dy[idx] = s.tmpY[idx] * (1 - smooth) + (s.tmpY[idx - 1] + s.tmpY[idx + 1] + s.tmpY[idx - COLS] + s.tmpY[idx + COLS]) * (smooth * 0.25);
                dz[idx] = s.tmpZ[idx] * (1 - smooth) + (s.tmpZ[idx - 1] + s.tmpZ[idx + 1] + s.tmpZ[idx - COLS] + s.tmpZ[idx + COLS]) * (smooth * 0.25);
              }
            }
          }

          // Broad, gentle resting silk wave (keeps edges straight & text legible)
          const waveAmp = calm ? 0 : 0.015 + scrollSpeed * 0.014;
          const cosR = Math.cos(s.rot);
          const sinR = Math.sin(s.rot);

          // Pass 1: Compute surface height field surfZ for smooth normal shading
          for (let y = 0; y < ROWS; y++) {
            const v = y / NY;
            const free = Math.pow(v, 1.35);
            for (let x = 0; x < COLS; x++) {
              const u = x / NX;
              const idx = y * COLS + x;

              let z = 0;
              if (!calm) {
                const a = u * 2.1 + tSec * 0.92 + s.phase;
                const b = v * 1.65 - tSec * 0.68 + s.phase * 1.3;
                z = (Math.sin(a) * 0.65 + Math.sin(b) * 0.35) * waveAmp * free;

                // Add subtle decaying radial silk ripples from quick taps/clicks
                for (let ri = 0; ri < s.ripples.length; ri++) {
                  const rip = s.ripples[ri];
                  const age = (now - rip.t0) / 1000;
                  const dist = Math.hypot(u - rip.u, v - rip.v);
                  const env = Math.exp(-age * 2.6) * Math.exp(-Math.pow((dist - age * 0.85) / 0.22, 2));
                  z += Math.sin((dist - age * 0.85) * 18.0) * 0.018 * env;
                }

                z += s.dz[idx];
              }
              s.surfZ[idx] = z;
            }
          }

          // Pass 2: Build interleaved vertex buffer for sheet + soft floating shadow
          let p = 0;
          for (let y = 0; y < ROWS; y++) {
            const v = y / NY;
            const free = Math.pow(v, 1.35);
            for (let x = 0; x < COLS; x++) {
              const u = x / NX;
              const idx = y * COLS + x;
              const z = s.surfZ[idx];

              // Analytic finite-difference slope for gentle matte silk lighting
              const xL = x > 0 ? s.surfZ[idx - 1] : z;
              const xR = x < NX ? s.surfZ[idx + 1] : z;
              const yU = y > 0 ? s.surfZ[idx - COLS] : z;
              const yD = y < NY ? s.surfZ[idx + COLS] : z;
              const gx = (xR - xL) * NX * 0.5;
              const gy = (yD - yU) * NY * 0.5;
              const light = calm ? 1.0 : Math.max(0.90, Math.min(1.06, 1.0 - gx * 0.14 - gy * 0.10 + z * 0.35));

              // Local unrotated position with gentle drape + clamped drag offset
              let qx = (u - 0.5) * w;
              let qy = (v - 0.5) * h;
              if (!calm) {
                const swayX = Math.sin(v * 1.65 - tSec * 0.68 + s.phase * 1.3) * waveAmp * w * 0.09 * free;
                const swayY = Math.sin(u * 2.1 + tSec * 0.92 + s.phase) * waveAmp * h * 0.04 * free;
                qx += swayX + s.dx[idx] * w;
                qy += swayY + s.dy[idx] * h;
              }

              // Subtle perspective breath (max ~±2% at rest instead of ±24%!)
              const persp = 1.0 + z * 1.25;
              qx *= persp;
              qy *= persp;

              // Rotate and place in canvas coordinates
              const wx = s.cx + (qx * cosR - qy * sinR);
              const wy = s.cy + (qx * sinR + qy * cosR);

              sheetData[p] = wx;
              sheetData[p + 1] = wy;
              sheetData[p + 2] = u;
              sheetData[p + 3] = v;
              sheetData[p + 4] = light;

              // Offset soft drop shadow slightly down-right proportional to elevation
              const shOff = 10 + Math.max(0, z) * 140;
              shadowData[p] = wx + shOff * 0.55;
              shadowData[p + 1] = wy + shOff;
              shadowData[p + 2] = u;
              shadowData[p + 3] = v;
              shadowData[p + 4] = 1.0;

              p += FLOATS_PER_VERT;
            }
          }

          // Draw soft drop shadow
          gl.useProgram(prShadow);
          gl.uniform2f(LShadow.uRes, W, H);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, shadowData, gl.DYNAMIC_DRAW);
          bindAttribs(LShadow);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
          gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

          // Draw smooth cloth sheet
          gl.useProgram(prSheet);
          gl.uniform2f(LSheet.uRes, W, H);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, s.tex);
          gl.uniform1i(LSheet.uTex, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, sheetData, gl.DYNAMIC_DRAW);
          bindAttribs(LSheet);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
          gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
        }
      };

      const loop = (now) => {
        const dt = Math.min(0.033, Math.max(0.004, (now - lastNow) / 1000));
        lastNow = now;
        this.renderFrame(now, dt);
        raf = visible && !still.matches ? requestAnimationFrame(loop) : 0;
      };

      this.io = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !raf) {
          lastNow = performance.now();
          raf = requestAnimationFrame(loop);
        }
      });
      this.io.observe(this);
      this.stop = () => cancelAnimationFrame(raf);
    }

    fallback(urls) {
      this.cv.remove();
      if (urls[0]) {
        const i = new Image();
        i.src = urls[0];
        i.alt = '';
        i.style.cssText = 'height:100%;display:block;margin:auto';
        this.appendChild(i);
      }
    }

    disconnectedCallback() {
      this.io && this.io.disconnect();
      this.stop && this.stop();
      this.cleanListeners && this.cleanListeners();
      this.cv && this.cv.remove();
      this.cv = null;
    }
  }

  customElements.get('rasmiq-cloth') || customElements.define('rasmiq-cloth', RasmiqCloth);
})();
