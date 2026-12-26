/* <rasmiq-cloth images="a.jpg,b.jpg" direction="down|up"></rasmiq-cloth>
   Interactive 3D Verlet cloth poster sheets inspired by slsh.studio.
   - Smooth, low-frequency silk drape at rest (crisp edges, legible typography).
   - Grab & drag ANY poster ANYWHERE across the canvas with real 3D folds,
     bunching, neighbor distance constraints, and normal-mapped silk shading.
   - Posters STAY where you drop them (with subtle folds relaxing smoothly in place)
     and can be picked up onto the top of the stack to arrange freely!
   - Full mobile touchscreen support: touching a poster locks scroll so you can
     drag in 360 degrees; touching open background scrolls the page normally.
   - Subtle floating cursor pill ("Drag · ...") on desktop hover + tiny Reset pill
     once any poster has been moved.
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
        if (x < NX) add(i, i + 1, x / NX, y / NY, (x + 1) / NX, y / NY, 0.92);
        if (y < NY) add(i, i + COLS, x / NX, y / NY, x / NX, (y + 1) / NY, 0.92);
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
      cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;-webkit-tap-highlight-color:transparent';
      this.appendChild(cv);

      // Sleek floating hover pill for desktop mouse users
      const pill = (this.pill = document.createElement('div'));
      pill.style.cssText =
        'position:absolute;left:0;top:0;z-index:30;pointer-events:none;opacity:0;transform:translate(-999px,-999px);' +
        'background:#0e0e0e;color:#f2f1ec;font-family:"Geist Mono",ui-monospace,monospace;font-size:11px;' +
        'letter-spacing:0.04em;padding:6px 12px;border-radius:999px;white-space:nowrap;' +
        'box-shadow:0 8px 24px rgba(0,0,0,0.22);transition:opacity 0.16s ease;';
      this.appendChild(pill);

      // Subtle Reset pill (only visible after a poster is dragged away from its stack)
      const resetBtn = (this.resetBtn = document.createElement('button'));
      resetBtn.type = 'button';
      resetBtn.textContent = 'Reset';
      resetBtn.setAttribute('aria-label', 'Reset poster stack');
      resetBtn.style.cssText =
        'position:absolute;right:18px;bottom:18px;z-index:32;opacity:0;pointer-events:none;' +
        'background:#0e0e0e;color:#f2f1ec;border:1px solid rgba(255,255,255,0.14);' +
        'font-family:"Geist Mono",ui-monospace,monospace;font-size:10.5px;text-transform:uppercase;' +
        'letter-spacing:0.08em;padding:7px 14px;border-radius:999px;cursor:pointer;' +
        'box-shadow:0 8px 22px rgba(0,0,0,0.16);transition:opacity 0.2s ease, transform 0.2s ease;';
      this.appendChild(resetBtn);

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

      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      const sheets = urls.map((url, idx) => {
        const s = {
          origIdx: idx,
          tex: gl.createTexture(),
          ready: false,
          aspect: 0.8,
          phase: idx * 1.65,
          label: customLabels[idx] || DEFAULT_LABELS[idx % DEFAULT_LABELS.length],
          // Persistent offset where the user dropped this poster (stays put!)
          shiftX: 0,
          shiftY: 0,
          targetShiftX: null, // used only during Reset animation
          targetShiftY: null,
          // Local Verlet displacement around (cx + shiftX, cy + shiftY)
          ox: new Float32Array(VERTS),
          oy: new Float32Array(VERTS),
          oz: new Float32Array(VERTS),
          pox: new Float32Array(VERTS),
          poy: new Float32Array(VERTS),
          poz: new Float32Array(VERTS),
          // Final world-space positions
          wx: new Float32Array(VERTS),
          wy: new Float32Array(VERTS),
          wz: new Float32Array(VERTS),
          // Smoothing scratch buffers
          tx: new Float32Array(VERTS),
          ty: new Float32Array(VERTS),
          tz: new Float32Array(VERTS),
          // Current placement (including shiftX, shiftY)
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
      let drag = null; // { sheet, gu, gv, px, py, startX, startY, prevX, prevY, id, isTouch, moved, brushOnly }

      const syncResetBtn = () => {
        const movedAny = sheets.some((s) => Math.hypot(s.shiftX, s.shiftY) > 10);
        resetBtn.style.opacity = movedAny ? '1' : '0';
        resetBtn.style.pointerEvents = movedAny ? 'auto' : 'none';
      };

      const onReset = (e) => {
        e.stopPropagation();
        drag = null;
        // Restore original stack order smoothly
        sheets.sort((a, b) => a.origIdx - b.origIdx);
        for (const s of sheets) {
          s.targetShiftX = 0;
          s.targetShiftY = 0;
        }
        resetBtn.style.opacity = '0';
        resetBtn.style.pointerEvents = 'none';
      };
      resetBtn.addEventListener('click', onReset);

      const updatePill = (text, lx, ly, show) => {
        if (!show || still.matches) {
          pill.style.opacity = '0';
          return;
        }
        pill.textContent = text;
        pill.style.opacity = '1';
        pill.style.transform = `translate(${Math.round(lx)}px, ${Math.round(ly - 26)}px) translate(-50%, -100%)`;
      };

      const hitTest = (lx, ly, isTouch) => {
        // Test front-to-back including generous pad on mobile touchscreens
        const pad = isTouch ? 0.09 : 0.04;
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
          if (u >= -pad && u <= 1 + pad && v >= -pad && v <= 1 + pad) {
            return {
              sheet: s,
              sheetIndex: i,
              u: Math.max(0, Math.min(1, u)),
              v: Math.max(0, Math.min(1, v)),
            };
          }
        }
        return null;
      };

      const applyBrush = (lx, ly, dvx, dvy) => {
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
              s.oz[idx] += Math.hypot(dvx, dvy) * 0.16 * f;
            }
          }
        }
      };

      const bringToFront = (sheet) => {
        const idx = sheets.indexOf(sheet);
        if (idx >= 0 && idx < sheets.length - 1) {
          sheets.splice(idx, 1);
          sheets.push(sheet);
        }
      };

      const startInteraction = (lx, ly, id, isTouch, showHoverPill) => {
        const hit = hitTest(lx, ly, isTouch);
        if (hit) {
          const s = hit.sheet;
          s.targetShiftX = null;
          s.targetShiftY = null;
          bringToFront(s);
          drag = {
            sheet: s,
            gu: hit.u,
            gv: hit.v,
            px: lx,
            py: ly,
            startX: lx,
            startY: ly,
            prevX: lx,
            prevY: ly,
            id,
            isTouch,
            moved: false,
            brushOnly: false,
          };
          if (!isTouch) {
            cv.style.cursor = 'grabbing';
            updatePill(s.label, lx, ly, showHoverPill);
          }
          return true; // hit a poster!
        }

        if (!isTouch) {
          // Desktop open-space drag brushes nearby cloth like wind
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
            id,
            isTouch: false,
            moved: true,
            brushOnly: true,
          };
        }
        return false;
      };

      const moveInteraction = (lx, ly, id, showHoverPill) => {
        if (!drag || drag.id !== id) return false;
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
        } else if (!drag.isTouch) {
          updatePill(drag.sheet.label, lx, ly, showHoverPill);
        }
        return !drag.brushOnly;
      };

      const finishInteraction = (lx, ly, isTouch, hasCoords) => {
        if (!drag) return;
        const finished = drag;
        drag = null;

        if (!finished.brushOnly) {
          const s = finished.sheet;
          if (!finished.moved && !still.matches) {
            // Quick tap/click launches a graceful tactile silk ripple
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
          } else if (finished.moved) {
            // KEEP POSTER RIGHT WHERE DROPPED! Commit mean drag delta to shiftX/shiftY
            // so the wrinkles relax smoothly in place instead of flying back to OG position.
            let sumX = 0, sumY = 0;
            for (let idx = 0; idx < VERTS; idx++) {
              sumX += s.ox[idx];
              sumY += s.oy[idx];
            }
            const avgX = sumX / VERTS;
            const avgY = sumY / VERTS;

            const r = cv.getBoundingClientRect();
            const marginX = Math.max(80, r.width * 0.42);
            const marginY = Math.max(60, r.height * 0.36);

            const prevSX = s.shiftX;
            const prevSY = s.shiftY;
            s.shiftX = Math.max(-marginX, Math.min(marginX, s.shiftX + avgX));
            s.shiftY = Math.max(-marginY, Math.min(marginY, s.shiftY + avgY));

            const dSX = s.shiftX - prevSX;
            const dSY = s.shiftY - prevSY;
            for (let idx = 0; idx < VERTS; idx++) {
              s.ox[idx] -= dSX;
              s.pox[idx] -= dSX;
              s.oy[idx] -= dSY;
              s.poy[idx] -= dSY;
            }
            syncResetBtn();
          }
        }

        if (!isTouch && hasCoords) {
          const hit = hitTest(lx, ly, false);
          cv.style.cursor = hit ? 'grab' : '';
          updatePill(hit ? `Drag · ${hit.sheet.label}` : '', lx, ly, Boolean(hit));
        } else {
          cv.style.cursor = '';
          updatePill('', 0, 0, false);
        }
      };

      // --- Desktop mouse events ---
      this.onWinMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      };

      const onPointerDown = (e) => {
        if (still.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
        const r = cv.getBoundingClientRect();
        startInteraction(e.clientX - r.left, e.clientY - r.top, e.pointerId, false, true);
        try { cv.setPointerCapture(e.pointerId); } catch {}
      };

      const onPointerMove = (e) => {
        if (still.matches || e.pointerType !== 'mouse') return;
        const r = cv.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;
        if (drag && !drag.isTouch && drag.id === e.pointerId) {
          moveInteraction(lx, ly, e.pointerId, true);
          return;
        }
        const hit = hitTest(lx, ly, false);
        cv.style.cursor = hit ? 'grab' : '';
        updatePill(hit ? `Drag · ${hit.sheet.label}` : '', lx, ly, Boolean(hit));
      };

      const onPointerUp = (e) => {
        if (e.pointerType !== 'mouse') return;
        if (cv.hasPointerCapture && cv.hasPointerCapture(e.pointerId)) {
          try { cv.releasePointerCapture(e.pointerId); } catch {}
        }
        const r = cv.getBoundingClientRect();
        finishInteraction(e.clientX - r.left, e.clientY - r.top, false, true);
      };

      const onPointerLeave = () => {
        if (!drag) updatePill('', 0, 0, false);
      };

      // --- Dedicated Mobile Touch events (non-passive so dragging a poster NEVER triggers page scroll!) ---
      const onTouchStart = (e) => {
        if (still.matches || e.touches.length !== 1) return;
        const t = e.touches[0];
        const r = cv.getBoundingClientRect();
        const hitPoster = startInteraction(t.clientX - r.left, t.clientY - r.top, t.identifier, true, false);
        if (hitPoster) {
          // Lock scrolling ONLY while touching directly on a poster!
          e.preventDefault();
          cv.style.touchAction = 'none';
        }
      };

      const onTouchMove = (e) => {
        if (!drag || !drag.isTouch || drag.brushOnly) return;
        for (let i = 0; i < e.touches.length; i++) {
          const t = e.touches[i];
          if (t.identifier === drag.id) {
            e.preventDefault(); // silky 360-degree drag on iOS Safari & Android Chrome!
            const r = cv.getBoundingClientRect();
            moveInteraction(t.clientX - r.left, t.clientY - r.top, t.identifier, false);
            break;
          }
        }
      };

      const onTouchEnd = (e) => {
        if (!drag || !drag.isTouch) return;
        cv.style.touchAction = 'pan-y';
        finishInteraction(0, 0, true, false);
      };

      const onBlur = () => {
        cv.style.touchAction = 'pan-y';
        finishInteraction(0, 0, false, false);
      };

      addEventListener('pointermove', this.onWinMove, { passive: true });
      addEventListener('blur', onBlur);
      cv.addEventListener('pointerdown', onPointerDown);
      cv.addEventListener('pointermove', onPointerMove, { passive: true });
      cv.addEventListener('pointerup', onPointerUp);
      cv.addEventListener('pointercancel', onPointerUp);
      cv.addEventListener('pointerleave', onPointerLeave);
      cv.addEventListener('touchstart', onTouchStart, { passive: false });
      cv.addEventListener('touchmove', onTouchMove, { passive: false });
      cv.addEventListener('touchend', onTouchEnd, { passive: true });
      cv.addEventListener('touchcancel', onTouchEnd, { passive: true });

      this.cleanListeners = () => {
        resetBtn.removeEventListener('click', onReset);
        removeEventListener('pointermove', this.onWinMove);
        removeEventListener('blur', onBlur);
        cv.removeEventListener('pointerdown', onPointerDown);
        cv.removeEventListener('pointermove', onPointerMove);
        cv.removeEventListener('pointerup', onPointerUp);
        cv.removeEventListener('pointercancel', onPointerUp);
        cv.removeEventListener('pointerleave', onPointerLeave);
        cv.removeEventListener('touchstart', onTouchStart);
        cv.removeEventListener('touchmove', onTouchMove);
        cv.removeEventListener('touchend', onTouchEnd);
        cv.removeEventListener('touchcancel', onTouchEnd);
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
        gl.depthMask(true);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const calm = still.matches;
        const scrollTarget = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + H)));
        const prevProg = prog;
        prog = calm ? 0.5 : prog + (scrollTarget - prog) * Math.min(1, dt * 4.5);
        const scrollSpeed = Math.min(1, Math.abs(prog - prevProg) * 16);

        ex += (mx - ex) * Math.min(1, dt * 3.5);
        ey += (my - ey) * Math.min(1, dt * 3.5);

        const tSec = calm ? 0 : now / 1000;
        const isNarrow = W < 640;
        const baseH = isNarrow ? Math.min(H * 0.58, W * 0.64) : Math.min(H * 0.56, W * 0.48);
        const n = sheets.length;
        const spread = 0.72 + prog * 0.34;
        const dir = up ? -1 : 1;

        for (let i = 0; i < n; i++) {
          const s = sheets[i];
          if (!s.ready) continue;

          // Smooth Reset glide if requested
          if (s.targetShiftX !== null) {
            s.shiftX += (s.targetShiftX - s.shiftX) * Math.min(1, dt * 7.5);
            s.shiftY += (s.targetShiftY - s.shiftY) * Math.min(1, dt * 7.5);
            if (Math.hypot(s.shiftX - s.targetShiftX, s.shiftY - s.targetShiftY) < 0.6) {
              s.shiftX = s.targetShiftX;
              s.shiftY = s.targetShiftY;
              s.targetShiftX = null;
              s.targetShiftY = null;
            }
          }

          const h = baseH;
          const w = h * s.aspect;
          const k = s.origIdx - (n - 1) / 2;

          s.w = w;
          s.h = h;
          s.cx =
            W * 0.5 +
            k * w * (isNarrow ? 0.34 : 0.44) * spread +
            s.shiftX +
            (calm ? 0 : ex * (12 + s.origIdx * 7));
          s.cy =
            H * 0.54 +
            dir * k * h * 0.085 * spread +
            dir * (0.5 - prog) * H * 0.14 +
            s.shiftY +
            (calm ? 0 : ey * (8 + s.origIdx * 5));
          s.rot = calm ? dir * k * 0.04 : dir * (k * 0.042 + (prog - 0.5) * 0.065);

          const cosR = Math.cos(s.rot);
          const sinR = Math.sin(s.rot);
          const isDragged = !calm && drag && !drag.brushOnly && drag.moved && drag.sheet === s;

          if (!calm) {
            const damping = isDragged ? 0.89 : 0.85;
            // Relax wrinkles gently around the poster's NEW resting spot (shiftX, shiftY)!
            const restPull = isDragged ? 0.008 : 0.065;
            const zPull = isDragged ? 0.025 : 0.09;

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

            if (isDragged) {
              const gqx = (drag.gu - 0.5) * w;
              const gqy = (drag.gv - 0.5) * h;
              const restGX = s.cx + (gqx * cosR - gqy * sinR);
              const restGY = s.cy + (gqx * sinR + gqy * cosR);
              let grabDeltaX = drag.px - restGX;
              let grabDeltaY = drag.py - restGY;

              const maxDrag = Math.max(W, H) * 0.72;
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
                    const ripple = Math.sin(Math.sqrt(distSq) * 14.0 - tSec * 1.8) * 8.0;
                    oz[idx] += (36.0 * weight + ripple * weight * 0.28 - oz[idx] * 0.22) * weight;
                  }
                }
              }
            }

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

                if (isDragged && dist < restLen * 0.96 && iter === 0) {
                  const buckle = (restLen - dist) * 0.18 * Math.sin(ax * 0.65 + ay * 0.55 + s.phase);
                  oz[a] += buckle;
                  oz[b] -= buckle;
                }
              }
            }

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

            for (let idx = 0; idx < VERTS; idx++) {
              if (oz[idx] > 78) oz[idx] = 78;
              else if (oz[idx] < -55) oz[idx] = -55;
              if (!isDragged && Math.abs(ox[idx]) < 0.05 && Math.abs(oy[idx]) < 0.05 && Math.abs(oz[idx]) < 0.05) {
                ox[idx] = pox[idx] = 0;
                oy[idx] = poy[idx] = 0;
                oz[idx] = poz[idx] = 0;
              }
            }
          }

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

          let p = 0;
          for (let y = 0; y < ROWS; y++) {
            const v = y / NY;
            for (let x = 0; x < COLS; x++) {
              const u = x / NX;
              const idx = y * COLS + x;
              const wx = s.wx[idx];
              const wy = s.wy[idx];
              const wz = s.wz[idx];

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
              if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }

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

          gl.clear(gl.DEPTH_BUFFER_BIT);
          gl.depthMask(false);
          gl.useProgram(prShadow);
          gl.uniform2f(LShadow.uRes, W, H);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, shadowData, gl.DYNAMIC_DRAW);
          bindAttribs(LShadow);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
          gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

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
      this.resetBtn && this.resetBtn.remove();
      this.cv = null;
    }
  }

  customElements.get('rasmiq-cloth') || customElements.define('rasmiq-cloth', RasmiqCloth);
})();
