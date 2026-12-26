/* <rasmiq-cloth images="a.jpg,b.jpg" direction="down|up"></rasmiq-cloth>
   Interactive 3D Verlet cloth poster sheets inspired by slsh.studio.
   - Smooth, low-frequency silk drape at rest (crisp edges, legible typography).
   - Grab & drag ANY sheet ANYWHERE across the canvas with real 3D folds,
     bunching, neighbor distance constraints, and normal-mapped silk shading.
   - Dragging across open space brushes nearby sheets smoothly like fabric in wind.
   - On release, damped rest-springs smoothly unroll & return every sheet evenly
     to its clean resting stack within ~1.8s (zero permanent creases).
   - Subtle floating cursor pill ("Drag · ...") on hover.
   - Zero libraries. Transparent background. Respects prefers-reduced-motion. */
(() => {
  const VS = `
    attribute vec2 aPos;
    attribute vec2 aUV;
    attribute float aShade;
    attribute float aZ;
    varying vec2 vUV;
    varying float vShade;
    uniform vec2 uRes;
    void main() {
      vUV = aUV;
      vShade = aShade;
      vec2 clip = (aPos / uRes) * 2.0 - 1.0;
      // Within each sheet, positive aZ (closer to viewer) maps to smaller depth
      float depth = clamp(-aZ / 160.0, -0.9, 0.9);
      gl_Position = vec4(clip.x, -clip.y, depth, 1.0);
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
      float aa = smoothstep(0.0, 0.005, edge.x) * smoothstep(0.0, 0.004, edge.y);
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
      gl_FragColor = vec4(0.04, 0.04, 0.03, 0.095 * soft);
    }
  `;

  const NX = 20;
  const NY = 24;
  const COLS = NX + 1;
  const ROWS = NY + 1;
  const VERTS = COLS * ROWS;
  const FLOATS_PER_VERT = 6; // x, y, u, v, shade, z

  const DEFAULT_LABELS = ['Shopify', 'Branding', 'Web Design', 'Automation'];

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

  function buildConstraints() {
    const list = [];
    const add = (a, b, ax, ay, bx, by, stiff) => {
      list.push({ a, b, rest: Math.hypot(bx - ax, by - ay), stiff });
    };
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const i = y * COLS + x;
        // Structural neighbors
        if (x < NX) add(i, i + 1, x / NX, y / NY, (x + 1) / NX, y / NY, 0.92);
        if (y < NY) add(i, i + COLS, x / NX, y / NY, x / NX, (y + 1) / NY, 0.92);
        // Shear diagonals keep fabric from collapsing flat into ribbons
        if (x < NX && y < NY) {
          add(i, i + COLS + 1, x / NX, y / NY, (x + 1) / NX, (y + 1) / NY, 0.55);
          add(i + 1, i + COLS, (x + 1) / NX, y / NY, x / NX, (y + 1) / NY, 0.55);
        }
      }
    }
    return list;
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
      this.style.cssText +=
        ';display:block;position:relative;z-index:20;width:100%;height:var(--cloth-height,80vh);overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none';
      this.setAttribute('aria-hidden', 'true');

      const cv = (this.cv = document.createElement('canvas'));
      cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y';
      this.appendChild(cv);

      // Sleek floating hover pill matching slsh.studio ("Drag the cloth" / poster name)
      const pill = (this.pill = document.createElement('div'));
      pill.style.cssText =
        'position:absolute;left:0;top:0;z-index:30;pointer-events:none;opacity:0;transform:translate(-999px,-999px);' +
        'background:#0e0e0e;color:#f2f1ec;font-family:"Geist Mono",ui-monospace,monospace;font-size:11px;' +
        'letter-spacing:0.04em;padding:6px 12px;border-radius:999px;white-space:nowrap;' +
        'box-shadow:0 8px 24px rgba(0,0,0,0.22);transition:opacity 0.16s ease;';
      this.appendChild(pill);

      const urls = (this.getAttribute('images') || '')
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean);
      const customLabels = (this.getAttribute('labels') || '')
        .split(',')
        .map((l) => l.trim())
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
      const constraints = buildConstraints();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

      const sheetData = new Float32Array(VERTS * FLOATS_PER_VERT);
      const shadowData = new Float32Array(VERTS * FLOATS_PER_VERT);

      const locs = (pr) => ({
        aPos: gl.getAttribLocation(pr, 'aPos'),
        aUV: gl.getAttribLocation(pr, 'aUV'),
        aShade: gl.getAttribLocation(pr, 'aShade'),
        aZ: gl.getAttribLocation(pr, 'aZ'),
        uRes: gl.getUniformLocation(pr, 'uRes'),
        uTex: gl.getUniformLocation(pr, 'uTex'),
      });
      const LSheet = locs(prSheet);
      const LShadow = locs(prShadow);

      gl.enable(gl.DEPTH_TEST); // Per-sheet self-occlusion without inter-sheet slicing
      gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      const sheets = urls.map((url, idx) => {
        const s = {
          tex: gl.createTexture(),
          ready: false,
          aspect: 0.8,
          phase: idx * 1.65,
          label: customLabels[idx] || DEFAULT_LABELS[idx % DEFAULT_LABELS.length],
          // Verlet particle offsets in pixel space relative to rest pose (allows free drag anywhere!)
          ox: new Float32Array(VERTS),
          oy: new Float32Array(VERTS),
          oz: new Float32Array(VERTS),
          pox: new Float32Array(VERTS),
          poy: new Float32Array(VERTS),
          poz: new Float32Array(VERTS),
          // Final world-space vertex positions (used for accurate normal lighting + shadows + hit-test)
          wx: new Float32Array(VERTS),
          wy: new Float32Array(VERTS),
          wz: new Float32Array(VERTS),
          // Smooth bending scratch buffers
          tx: new Float32Array(VERTS),
          ty: new Float32Array(VERTS),
          tz: new Float32Array(VERTS),
          // Resting pose placement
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

      // Pointer & drag state
      let hoverSheet = null;
      let drag = null; // { sheet, gu, gv, vIdx, px, py, startX, startY, prevX, prevY, pointerId, moved, brushOnly }
      let pillX = -999, pillY = -999;

      const updatePill = (text, lx, ly, show) => {
        if (!show || still.matches) {
          pill.style.opacity = '0';
          return;
        }
        pill.textContent = text;
        pill.style.opacity = '1';
        pillX = lx;
        pillY = ly - 26;
        pill.style.transform = `translate(${Math.round(pillX)}px, ${Math.round(pillY)}px) translate(-50%, -100%)`;
      };

      const hitTest = (lx, ly) => {
        // Test front-to-back against actual deformed sheet bounds for accurate grabbing even mid-wave/mid-drag
        for (let i = sheets.length - 1; i >= 0; i--) {
          const s = sheets[i];
          if (!s.ready || !s.w || !s.h) continue;
          const dx = lx - s.cx;
          const dy = ly - s.cy;
          const cos = Math.cos(-s.rot);
          const sin = Math.sin(-s.rot);
          const rx = dx * cos - dy * sin;
          const ry = dx * sin + dy * cos;
          const u = rx / s.w + 0.5;
          const v = ry / s.h + 0.5;
          const pad = 0.04;
          if (u >= -pad && u <= 1 + pad && v >= -pad && v <= 1 + pad) {
            return {
              sheet: s,
              u: Math.max(0, Math.min(1, u)),
              v: Math.max(0, Math.min(1, v)),
            };
          }
        }
        return null;
      };

      const applyBrush = (lx, ly, dvx, dvy) => {
        // Brushing/dragging over empty space pushes nearby cloth vertices like wind
        const radius = 135;
        const rSq = radius * radius;
        for (let si = 0; si < sheets.length; si++) {
          const s = sheets[si];
          if (!s.ready) continue;
          for (let idx = 0; idx < VERTS; idx++) {
            const dx = s.wx[idx] - lx;
            const dy = s.wy[idx] - ly;
            const dSq = dx * dx + dy * dy;
            if (dSq < rSq) {
              const f = Math.pow(1 - Math.sqrt(dSq) / radius, 1.5);
              s.ox[idx] += dvx * 0.42 * f;
              s.oy[idx] += dvy * 0.42 * f;
              s.oz[idx] += (Math.hypot(dvx, dvy) * 0.16) * f;
            }
          }
        }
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
          const dvx = lx - drag.prevX;
          const dvy = ly - drag.prevY;
          drag.prevX = lx;
          drag.prevY = ly;
          drag.px = lx;
          drag.py = ly;
          if (!drag.moved && Math.hypot(lx - drag.startX, ly - drag.startY) > 4) {
            drag.moved = true;
          }
          if (drag.brushOnly) {
            applyBrush(lx, ly, dvx, dvy);
          } else {
            // Keep label following dragged sheet just like slsh.studio
            updatePill(drag.sheet.label, lx, ly, e.pointerType === 'mouse');
          }
          cv.style.cursor = 'grabbing';
          return;
        }

        if (e.pointerType === 'mouse') {
          const hit = hitTest(lx, ly);
          hoverSheet = hit ? hit.sheet : null;
          if (hit) {
            cv.style.cursor = 'grab';
            updatePill(`Drag · ${hit.sheet.label}`, lx, ly, true);
          } else {
            cv.style.cursor = '';
            updatePill('', lx, ly, false);
          }
        }
      };

      const onPointerDown = (e) => {
        if (still.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
        const r = cv.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;
        const hit = hitTest(lx, ly);

        if (hit) {
          drag = {
            sheet: hit.sheet,
            gu: hit.u,
            gv: hit.v,
            px: lx,
            py: ly,
            startX: lx,
            startY: ly,
            prevX: lx,
            prevY: ly,
            pointerId: e.pointerId,
            moved: false,
            brushOnly: false,
          };
          cv.style.cursor = 'grabbing';
          updatePill(hit.sheet.label, lx, ly, e.pointerType === 'mouse');
        } else {
          // Even dragging anywhere on open canvas gently brushes the cloth sheets!
          drag = {
            sheet: null,
            gu: 0,
            gv: 0,
            px: lx,
            py: ly,
            startX: lx,
            startY: ly,
            prevX: lx,
            prevY: ly,
            pointerId: e.pointerId,
            moved: true,
            brushOnly: true,
          };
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

        // Quick tap/click launches a graceful tactile impulse across that sheet
        if (!finished.brushOnly && !finished.moved && !still.matches) {
          const s = finished.sheet;
          for (let y = 0; y < ROWS; y++) {
            const v = y / NY;
            for (let x = 0; x < COLS; x++) {
              const u = x / NX;
              const d = Math.hypot(u - finished.gu, v - finished.gv);
              const env = Math.exp(-d * d * 7.5);
              const idx = y * COLS + x;
              s.oz[idx] += 18 * env;
              s.poz[idx] -= 4.5 * env;
            }
          }
        }

        if (e && e.pointerType === 'mouse') {
          const r = cv.getBoundingClientRect();
          const lx = e.clientX - r.left;
          const ly = e.clientY - r.top;
          const hit = hitTest(lx, ly);
          hoverSheet = hit ? hit.sheet : null;
          cv.style.cursor = hit ? 'grab' : '';
          updatePill(hit ? `Drag · ${hit.sheet.label}` : '', lx, ly, Boolean(hit));
        } else {
          cv.style.cursor = '';
          updatePill('', 0, 0, false);
        }
      };

      const onLeave = () => {
        if (!drag) {
          hoverSheet = null;
          updatePill('', 0, 0, false);
        }
      };
      const onBlur = () => endDrag(null);

      addEventListener('pointermove', this.onWinMove, { passive: true });
      addEventListener('blur', onBlur);
      cv.addEventListener('pointermove', onPointerMove, { passive: true });
      cv.addEventListener('pointerdown', onPointerDown);
      cv.addEventListener('pointerup', endDrag);
      cv.addEventListener('pointercancel', endDrag);
      cv.addEventListener('pointerleave', onLeave);

      this.cleanListeners = () => {
        removeEventListener('pointermove', this.onWinMove);
        removeEventListener('blur', onBlur);
        cv.removeEventListener('pointermove', onPointerMove);
        cv.removeEventListener('pointerdown', onPointerDown);
        cv.removeEventListener('pointerup', endDrag);
        cv.removeEventListener('pointercancel', endDrag);
        cv.removeEventListener('pointerleave', onLeave);
      };

      const bindAttribs = (L) => {
        const stride = FLOATS_PER_VERT * 4;
        gl.enableVertexAttribArray(L.aPos);
        gl.vertexAttribPointer(L.aPos, 2, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(L.aUV);
        gl.vertexAttribPointer(L.aUV, 2, gl.FLOAT, false, stride, 8);
        gl.enableVertexAttribArray(L.aShade);
        gl.vertexAttribPointer(L.aShade, 1, gl.FLOAT, false, stride, 16);
        gl.enableVertexAttribArray(L.aZ);
        gl.vertexAttribPointer(L.aZ, 1, gl.FLOAT, false, stride, 20);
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
        const scrollSpeed = Math.min(1, Math.abs(prog - prevProg) * 16);

        ex += (mx - ex) * Math.min(1, dt * 3.5);
        ey += (my - ey) * Math.min(1, dt * 3.5);

        const tSec = calm ? 0 : now / 1000;
        const baseH = Math.min(H * 0.56, W * 0.48);
        const n = sheets.length;
        const spread = 0.72 + prog * 0.34;
        const dir = up ? -1 : 1;

        for (let i = 0; i < n; i++) {
          const s = sheets[i];
          if (!s.ready) continue;

          const h = baseH;
          const w = h * s.aspect;
          const k = i - (n - 1) / 2;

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

          const cosR = Math.cos(s.rot);
          const sinR = Math.sin(s.rot);
          const isDragged = !calm && drag && !drag.brushOnly && drag.moved && drag.sheet === s;

          // Step Verlet cloth physics (2 substeps for silky drape & dramatic realistic folds)
          if (!calm) {
            const damping = isDragged ? 0.89 : 0.86;
            // Weak rest spring while dragging = free dramatic folding anywhere on canvas!
            // Stronger rest spring on release = smooth unroll back to even resting pose (~1.6s)!
            const restPull = isDragged ? 0.008 : 0.062;
            const zPull = isDragged ? 0.025 : 0.085;

            const ox = s.ox, oy = s.oy, oz = s.oz;
            const pox = s.pox, poy = s.poy, poz = s.poz;

            for (let idx = 0; idx < VERTS; idx++) {
              const vx = (ox[idx] - pox[idx]) * damping;
              const vy = (oy[idx] - poy[idx]) * damping;
              const vz = (oz[idx] - poz[idx]) * damping;
              pox[idx] = ox[idx];
              poy[idx] = oy[idx];
              poz[idx] = oz[idx];
              ox[idx] += vx - ox[idx] * restPull;
              oy[idx] += vy - oy[idx] * restPull;
              oz[idx] += vz - oz[idx] * zPull;
            }

            // Apply free-range pointer grab pin across a soft cloth patch
            let grabDeltaX = 0, grabDeltaY = 0;
            if (isDragged) {
              // Target grab anchor in rest space
              const gqx = (drag.gu - 0.5) * w;
              const gqy = (drag.gv - 0.5) * h;
              const restGX = s.cx + (gqx * cosR - gqy * sinR);
              const restGY = s.cy + (gqx * sinR + gqy * cosR);
              grabDeltaX = drag.px - restGX;
              grabDeltaY = drag.py - restGY;

              // Gently clamp ONLY to keep cloth inside a generous canvas margin (never lost offscreen)
              const maxDrag = Math.max(W, H) * 0.65;
              const mag = Math.hypot(grabDeltaX, grabDeltaY);
              if (mag > maxDrag) {
                const sc = maxDrag / mag;
                grabDeltaX *= sc;
                grabDeltaY *= sc;
              }

              for (let y = 0; y < ROWS; y++) {
                const v = y / NY;
                for (let x = 0; x < COLS; x++) {
                  const u = x / NX;
                  const du = u - drag.gu;
                  const dv = v - drag.gv;
                  const distSq = du * du + dv * dv;
                  if (distSq < 0.28) {
                    const weight = Math.exp(-distSq / (2 * 0.17 * 0.17));
                    const idx = y * COLS + x;
                    ox[idx] += (grabDeltaX - ox[idx]) * weight * 0.72;
                    oy[idx] += (grabDeltaY - oy[idx]) * weight * 0.72;
                    // Lift grabbed fabric smoothly toward viewer for silky 3D folds
                    const ripple = Math.sin(Math.sqrt(distSq) * 14.0 - tSec * 1.8) * 8.0;
                    oz[idx] += (36.0 * weight + ripple * weight * 0.28 - oz[idx] * 0.22) * weight;
                  }
                }
              }
            }

            // Distance constraints preserve fabric structure & buckle naturally into smooth 3D folds
            const rxStep = w / NX;
            const ryStep = h / NY;
            for (let iter = 0; iter < 5; iter++) {
              for (let ci = 0; ci < constraints.length; ci++) {
                const c = constraints[ci];
                const a = c.a;
                const b = c.b;
                const ax = a % COLS, ay = (a - ax) / COLS;
                const bx = b % COLS, by = (b - bx) / COLS;

                const dRestX = (bx - ax) * rxStep;
                const dRestY = (by - ay) * ryStep;
                const restLen = Math.hypot(dRestX, dRestY);

                const curDX = dRestX + (ox[b] - ox[a]);
                const curDY = dRestY + (oy[b] - oy[a]);
                const curDZ = oz[b] - oz[a];
                const dist = Math.hypot(curDX, curDY, curDZ) || 0.0001;
                const diff = (dist - restLen) / dist;
                const kS = diff * 0.5 * c.stiff * (isDragged ? 0.85 : 0.48);

                ox[a] += curDX * kS;
                oy[a] += curDY * kS;
                oz[a] += curDZ * kS;
                ox[b] -= curDX * kS;
                oy[b] -= curDY * kS;
                oz[b] -= curDZ * kS;

                // Gentle, broad out-of-plane buckling creates velvety silk folds when bunched
                if (isDragged && dist < restLen * 0.96 && iter === 0) {
                  const buckle = (restLen - dist) * 0.18 * Math.sin(ax * 0.65 + ay * 0.55 + s.phase);
                  oz[a] += buckle;
                  oz[b] -= buckle;
                }
              }
            }

            // 2 light Laplacian bending-smoothing passes keep pleats wide & silky (zero zigzag striping)
            const sm = isDragged ? 0.24 : 0.10;
            for (let pass = 0; pass < 2; pass++) {
              s.tx.set(ox); s.ty.set(oy); s.tz.set(oz);
              for (let y = 1; y < NY; y++) {
                for (let x = 1; x < NX; x++) {
                  const idx = y * COLS + x;
                  ox[idx] = s.tx[idx] * (1 - sm) + (s.tx[idx - 1] + s.tx[idx + 1] + s.tx[idx - COLS] + s.tx[idx + COLS]) * (sm * 0.25);
                  oy[idx] = s.ty[idx] * (1 - sm) + (s.ty[idx - 1] + s.ty[idx + 1] + s.ty[idx - COLS] + s.ty[idx + COLS]) * (sm * 0.25);
                  oz[idx] = s.tz[idx] * (1 - sm) + (s.tz[idx - 1] + s.tz[idx + 1] + s.tz[idx - COLS] + s.tz[idx + COLS]) * (sm * 0.25);
                }
              }
            }

            // Clamp extreme Z so shadows stay crisp & realistic
            for (let idx = 0; idx < VERTS; idx++) {
              if (oz[idx] > 78) oz[idx] = 78;
              else if (oz[idx] < -55) oz[idx] = -55;
              // Clean micro-residual when resting so sheet sits flawlessly smooth
              if (!isDragged && Math.abs(ox[idx]) < 0.05 && Math.abs(oy[idx]) < 0.05 && Math.abs(oz[idx]) < 0.05) {
                ox[idx] = pox[idx] = 0;
                oy[idx] = poy[idx] = 0;
                oz[idx] = poz[idx] = 0;
              }
            }
          }

          // Pass 1: Compute final 3D world-space positions (smooth silk rest wave + Verlet drag offset)
          const waveAmp = calm ? 0 : 0.013 + scrollSpeed * 0.010;
          for (let y = 0; y < ROWS; y++) {
            const v = y / NY;
            const free = Math.pow(v, 1.35);
            for (let x = 0; x < COLS; x++) {
              const u = x / NX;
              const idx = y * COLS + x;

              const a = u * 2.1 + tSec * 0.9 + s.phase;
              const b = v * 1.65 - tSec * 0.65 + s.phase * 1.3;
              const waveZ = calm ? 0 : (Math.sin(a) * 0.65 + Math.sin(b) * 0.35) * waveAmp * free * h;
              const swayX = calm ? 0 : Math.sin(b) * waveAmp * w * 0.08 * free;
              const swayY = calm ? 0 : Math.sin(a) * waveAmp * h * 0.035 * free;

              const totalZ = waveZ + s.oz[idx];
              const persp = 1.0 + Math.max(-0.18, Math.min(0.24, totalZ / (h * 1.45)));

              const lxLocal = ((u - 0.5) * w + swayX) * persp;
              const lyLocal = ((v - 0.5) * h + swayY) * persp;

              s.wx[idx] = s.cx + (lxLocal * cosR - lyLocal * sinR) + s.ox[idx];
              s.wy[idx] = s.cy + (lxLocal * sinR + lyLocal * cosR) + s.oy[idx];
              s.wz[idx] = totalZ;
            }
          }

          // Pass 2: Compute real 3D surface normals & assemble interleaved VBO for shadow + sheet
          let p = 0;
          for (let y = 0; y < ROWS; y++) {
            const v = y / NY;
            for (let x = 0; x < COLS; x++) {
              const u = x / NX;
              const idx = y * COLS + x;
              const wx = s.wx[idx];
              const wy = s.wy[idx];
              const wz = s.wz[idx];

              // Cross-product normal for rich, physically plausible fold shading
              const iL = x > 0 ? idx - 1 : idx;
              const iR = x < NX ? idx + 1 : idx;
              const iU = y > 0 ? idx - COLS : idx;
              const iD = y < NY ? idx + COLS : idx;
              const tx = s.wx[iR] - s.wx[iL], ty = s.wy[iR] - s.wy[iL], tz = s.wz[iR] - s.wz[iL];
              const bx = s.wx[iD] - s.wx[iU], by = s.wy[iD] - s.wy[iU], bz = s.wz[iD] - s.wz[iU];
              let nx = ty * bz - tz * by;
              let ny = tz * bx - tx * bz;
              let nz = tx * by - ty * bx;
              const nLen = Math.hypot(nx, ny, nz) || 1;
              nx /= nLen; ny /= nLen; nz /= nLen;
              if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; } // Double-sided cloth folds stay softly lit

              // Soft studio key light (-0.32, -0.42, 0.85)
              const ndotl = nx * -0.32 + ny * -0.42 + nz * 0.85;
              const foldAO = Math.min(1, Math.abs(nz) * 0.65 + 0.35);
              const light = calm
                ? 1.0
                : Math.max(0.56, Math.min(1.08, (0.76 + ndotl * 0.30) * foldAO + (1 - foldAO) * 0.58));

              sheetData[p] = wx;
              sheetData[p + 1] = wy;
              sheetData[p + 2] = u;
              sheetData[p + 3] = v;
              sheetData[p + 4] = light;
              sheetData[p + 5] = wz;

              // Dynamic soft drop shadow lifts further as cloth is pulled forward
              const lift = Math.max(0, wz) * 0.28 + 10;
              shadowData[p] = wx + lift * 0.55;
              shadowData[p + 1] = wy + lift;
              shadowData[p + 2] = u;
              shadowData[p + 3] = v;
              shadowData[p + 4] = 1.0;
              shadowData[p + 5] = 0;

              p += FLOATS_PER_VERT;
            }
          }

          // Clear depth buffer between sheets so sheets stay strictly back-to-front,
          // while self-folds WITHIN each sheet sort cleanly per-pixel!
          gl.clear(gl.DEPTH_BUFFER_BIT);
          gl.depthMask(false);
          gl.useProgram(prShadow);
          gl.uniform2f(LShadow.uRes, W, H);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, shadowData, gl.DYNAMIC_DRAW);
          bindAttribs(LShadow);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
          gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

          // Draw interactive cloth sheet with per-pixel depth sorting for smooth fold overlaps
          gl.depthMask(true);
          gl.clear(gl.DEPTH_BUFFER_BIT);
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
      this.pill && this.pill.remove();
      this.cv = null;
    }
  }

  customElements.get('rasmiq-cloth') || customElements.define('rasmiq-cloth', RasmiqCloth);
})();
