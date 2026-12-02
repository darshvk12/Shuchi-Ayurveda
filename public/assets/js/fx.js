/* Shuchi Ayurveda — scroll effects, transitions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(pointer:fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const html = document.documentElement, body = document.body;

  /* ---------- page transition ---------- */
  if (html.classList.contains('arriving')) requestAnimationFrame(() => requestAnimationFrame(() => {
    html.classList.remove('arriving'); html.classList.add('arrived');
    setTimeout(() => html.classList.remove('arrived'), 420);
  }));
  addEventListener('pageshow', e => { if (e.persisted) html.classList.remove('leaving', 'arriving'); });
  if (!RM) document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault();
    try { sessionStorage.setItem('sa-pt', '1'); } catch (_) {}
    html.classList.add('leaving');
    setTimeout(() => location.href = a.href, 260);
  });

  /* ---------- split headings + scrub words ---------- */
  const wrapWords = (el, mk) => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; f.append(/^\s+$/.test(t) ? ' ' : mk(t, i++)); });
        n.replaceWith(f);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
    return i;
  };
  $$('.display,.phero h1').forEach(el => {
    wrapWords(el, (t, i) => {
      const w = document.createElement('span'), wi = document.createElement('span');
      w.className = 'w'; wi.className = 'wi'; wi.style.setProperty('--i', i); wi.textContent = t; w.append(wi); return w;
    });
    el.classList.add('sph');
    if (!el.hasAttribute('data-r')) el.classList.add('in');
  });
  const scrubs = $$('[data-scrub]').map(el => {
    wrapWords(el, t => { const s = document.createElement('span'); s.className = 'sw'; s.textContent = t; return s; });
    return [el, $$('.sw', el)];
  });

  /* ---------- magnetic ---------- */
  if (FINE && !RM) $$('.btn,.arrow').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px');
      b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px');
    });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });

  /* ---------- pointer parallax (hero + product shot) ---------- */
  if (FINE && !RM) $$('.hero,.phero').forEach(h => {
    let px = 0, py = 0, tx = 0, ty = 0, on = false;
    const loop = () => {
      px += (tx - px) * .07; py += (ty - py) * .07;
      h.style.setProperty('--px', px.toFixed(3)); h.style.setProperty('--py', py.toFixed(3));
      if (Math.abs(tx - px) + Math.abs(ty - py) > .002) requestAnimationFrame(loop); else on = false;
    };
    h.addEventListener('pointermove', e => {
      const r = h.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1;
      if (!on) { on = true; requestAnimationFrame(loop); }
    });
  });

  /* ---------- smooth wheel scrolling ---------- */
  if (FINE && !RM) {
    html.style.scrollBehavior = 'auto';
    let target = scrollY, cur = scrollY, run = false, last = 0;
    const step = now => {
      if (!run) return;
      const dt = Math.min(50, now - last); last = now;
      cur += (target - cur) * (1 - Math.exp(-dt / 115));
      if (Math.abs(target - cur) < .5) { cur = target; run = false; }
      scrollTo(0, cur);
      if (run) requestAnimationFrame(step);
    };
    addEventListener('wheel', e => {
      if (e.ctrlKey || body.classList.contains('locked') || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const d = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      if (!run) { target = cur = scrollY; }
      target = clamp(target + d, 0, html.scrollHeight - innerHeight);
      if (!run) { run = true; last = performance.now(); requestAnimationFrame(step); }
    }, { passive: false });
    const stop = () => { run = false; };
    addEventListener('keydown', stop); addEventListener('pointerdown', stop); addEventListener('touchstart', stop, { passive: true });
  }

  /* ---------- interactive apothecary folio (#process) ---------- */
  const proc = $('.proc-sec');
  if (proc) {
    const blades = $$('.proc-blade', proc), triggers = $$('.pb-trigger', proc),
      cnt = $('.proc-count b', proc), folio = $('.proc-folio', proc);
    let active = Math.max(0, blades.findIndex(b => b.classList.contains('is-active')));
    let procVis = false, procHold = false, procTouched = 0;
    const go = i => {
      active = (i + blades.length) % blades.length;
      blades.forEach((b, k) => b.classList.toggle('is-active', k === active));
      triggers.forEach((t, k) => t.setAttribute('aria-expanded', String(k === active)));
      if (cnt) cnt.textContent = String(active + 1).padStart(2, '0');
    };
    const touch = () => { procTouched = performance.now(); };
    triggers.forEach((t, i) => t.addEventListener('click', () => { touch(); go(i); }));
    $$('[data-proc-dir]', proc).forEach(b => b.addEventListener('click', () => { touch(); go(active + parseInt(b.dataset.procDir, 10)); }));
    $$('[data-proc-next]', proc).forEach(b => b.addEventListener('click', () => { touch(); go(active + 1); }));
    if (folio) {
      folio.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); touch(); go(active + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); touch(); go(active - 1); }
      });
      folio.addEventListener('mouseenter', () => { procHold = true; });
      folio.addEventListener('mouseleave', () => { procHold = false; });
      folio.addEventListener('focusin', () => { procHold = true; });
      folio.addEventListener('focusout', () => { procHold = false; });
    }
    new IntersectionObserver(es => { procVis = es[0].isIntersecting; }, { threshold: .2 }).observe(proc);
    setInterval(() => {
      if (procVis && !procHold && !document.hidden && !RM && performance.now() - procTouched > 2500) {
        go(active + 1);
      }
    }, 1800);
  }

  /* ---------- scroll-driven ---------- */
  const bar = $('.progress'), hero = $('.hero'), film = $('.film-frame'),
    floats = $$('[data-float]'), sbar = $('.sbar'), ph = $('.phero'), foot = $('.footer'), fw = $('.fword span');
  const measure = () => {};
  const update = () => {
    const y = scrollY, vh = innerHeight;
    if (bar) bar.style.transform = `scaleX(${clamp(y / Math.max(1, html.scrollHeight - vh)).toFixed(4)})`;
    if (hero) hero.style.setProperty('--so', clamp(y / vh).toFixed(3));
    if (film && !RM) {
      const r = film.getBoundingClientRect();
      film.style.setProperty('--ft', (1 - clamp((vh - r.top) / (vh * .75))).toFixed(3));
    }
    if (!RM) floats.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.float)).toFixed(1)}px,0) rotate(${el.dataset.rot || 0}deg)`;
    });
    scrubs.forEach(([el, ws]) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const n = Math.round(clamp((vh * .82 - r.top) / (r.height + vh * .3)) * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', RM || i < n));
    });
    if (sbar) sbar.classList.toggle('on', y > ph.offsetHeight * .8 && foot.getBoundingClientRect().top > vh);
    if (fw) fw.style.setProperty('--fw', clamp((vh - fw.getBoundingClientRect().top) / 140).toFixed(3));
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; update(); }); } }, { passive: true });
  addEventListener('resize', () => { measure(); update(); });
  addEventListener('load', () => { measure(); update(); });
  measure(); update();

  /* ---------- drag scroller ---------- */
  $$('.hrow').forEach(row => {
    let down = false, sx = 0, sl = 0, v = 0, lx = 0, moved = false;
    row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = lx = e.clientX; sl = row.scrollLeft; v = 0; });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 5) { moved = true; row.classList.add('dragging'); }
      row.scrollLeft = sl - dx; v = e.clientX - lx; lx = e.clientX;
    });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      setTimeout(() => row.classList.remove('dragging'), 0);
      const glide = () => { if (Math.abs(v) < .4 || down) return; row.scrollLeft -= v; v *= .94; requestAnimationFrame(glide); };
      if (moved) glide();
    });
    row.addEventListener('dragstart', e => e.preventDefault());
  });

  /* ---------- film ---------- */
  const vid = $('.film-frame video');
  if (vid) {
    new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? vid.play().catch(() => {}) : vid.pause(); }), { threshold: .35 }).observe(vid);
    const b = $('.film-frame .snd'), lab = $('span', b);
    b.addEventListener('click', () => {
      vid.muted = !vid.muted;
      if (!vid.muted) { vid.currentTime = 0; vid.play().catch(() => {}); }
      lab.textContent = vid.muted ? 'Play with sound' : 'Mute';
    });
  }

  /* ---------- gold flow shader ---------- */
  const FS = `precision mediump float;uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;vec2 q=vec2(fbm(uv*1.5+t*.07),fbm(uv*1.5-t*.06+4.));
float f=fbm(uv*2.1+q*1.9+vec2(t*.05,-t*.08));float band=smoothstep(.4,.8,f);float d=length(uv*vec2(.8,1.));
vec3 g=mix(vec3(.5,.34,.1),vec3(1.,.87,.56),band);vec3 c=g*pow(band,1.5)*.6*smoothstep(1.15,.1,d);
c+=vec3(1.,.8,.45)*pow(f,7.)*1.6*smoothstep(1.,.2,d);gl_FragColor=vec4(c+vec3(.043,.133,.094),1.);}`;
  if (!RM) $$('canvas.gl').forEach(cv => {
    const gl = cv.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(p, 'r'), ut = gl.getUniformLocation(p, 't');
    let vis = false, raf = 0;
    const size = () => { cv.width = Math.max(2, cv.clientWidth * .5); cv.height = Math.max(2, cv.clientHeight * .5); gl.viewport(0, 0, cv.width, cv.height); };
    const draw = now => {
      if (!vis || !cv.isConnected) { raf = 0; return; }
      gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    };
    size(); addEventListener('resize', size);
    new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(draw); }).observe(cv);
  });
})();
