/* Shuchi Ayurveda — interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const body = document.body;

  /* ---------- nav ---------- */
  const nav = $('.nav');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    body.classList.toggle('scrolled', y > 320);
    nav.classList.toggle('hide', y > 500 && y > lastY && !body.classList.contains('menu-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      body.classList.toggle('locked', open);
    });
    $$('.mmenu a').forEach(a => a.addEventListener('click', () => body.classList.remove('menu-open', 'locked')));
  }

  /* ---------- fit giant words ---------- */
  const fitWords = () => $$('[data-fit]').forEach(el => {
    const box = el.parentElement;
    el.style.fontSize = '100px';
    const w = el.getBoundingClientRect().width || 1;
    const target = box.clientWidth * parseFloat(el.dataset.fit);
    const maxH = innerHeight * (parseFloat(el.dataset.maxh) || 0.36);
    el.style.fontSize = Math.min(100 * target / w, maxH) + 'px';
  });
  fitWords();
  addEventListener('resize', fitWords);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWords);

  /* ---------- reveal + counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.dataset.count) count(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
  $$('[data-r],[data-count]').forEach(el => io.observe(el));
  function count(el) {
    const to = parseFloat(el.dataset.count), suf = el.dataset.suf || '';
    if (RM) { el.textContent = to + suf; return; }
    const t0 = performance.now();
    const step = now => {
      const t = clamp((now - t0) / 1600), e = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.round(to * e) + suf;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- parallax image ---------- */
  const par = $$('[data-par]');
  if (par.length && !RM) {
    const tick = () => {
      par.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
        el.style.transform = `translateY(${(-p * 15).toFixed(2)}%)`;
      });
    };
    addEventListener('scroll', tick, { passive: true });
    tick();
  }

  /* ---------- hero slider ---------- */
  const hero = $('.hero');
  let enterHero = () => {};
  if (hero) {
    const slides = $$('.slide', hero), tabs = $$('.tabs button', hero), ul = $('.tabs .ul', hero);
    const F = { 'l-word': .40, 'l-shadow': .30, 'l-prod': .15, 'l-leaf': .55, 'l-corner': .75, 'l-info': .25 };
    const layers = s => $$('.layer', s).map(l => [l, F[[...l.classList].find(c => F[c] !== undefined)] || .3]);
    const COVER = [[0, 0], [.031, .006], [.134, .012], [.206, .023], [.278, .047], [.34, .07], [.412, .105], [.485, .158], [.546, .246], [.583, .55], [.62, .825], [.69, .9], [.79, .94], [.85, .956], [.93, .975], [1, 1]];
    const cover = t => {
      for (let i = 1; i < COVER.length; i++) if (t <= COVER[i][0]) {
        const [t0, c0] = COVER[i - 1], [t1, c1] = COVER[i], k = (t - t0) / (t1 - t0);
        return c0 + (c1 - c0) * (k * k * (3 - 2 * k));
      }
      return 1;
    };
    let cur = 0, busy = false, lastAct = 0, enterTimer;
    const underline = i => {
      tabs.forEach((b, j) => b.setAttribute('aria-current', j === i));
      const b = tabs[i];
      ul.style.width = b.offsetWidth + 'px';
      ul.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    const set = (ls, x) => ls.forEach(([l, f]) => l.style.transform = `translate3d(${(x * f).toFixed(1)}px,0,0)`);
    const clear = s => { s.style.clipPath = ''; $$('.layer', s).forEach(l => l.style.transform = ''); };
    function go(to, dir) {
      to = (to + slides.length) % slides.length;
      if (busy || to === cur) return;
      clearTimeout(enterTimer);
      body.classList.remove('hero-enter');
      const A = slides[cur], B = slides[to];
      underline(to);
      if (RM) { A.classList.remove('cur'); B.classList.add('cur'); cur = to; return; }
      busy = true;
      const W = hero.clientWidth, la = layers(A), lb = layers(B), t0 = performance.now(), DUR = 1050;
      B.classList.add('under');
      set(lb, dir * W);
      const frame = now => {
        const t = (now - t0) / DUR, c = cover(Math.min(t, 1));
        A.style.clipPath = dir > 0 ? `inset(0 ${c * 100}% 0 0)` : `inset(0 0 0 ${c * 100}%)`;
        la.forEach(([l]) => l.style.transform = `translate3d(${(-dir * c * .14 * W).toFixed(1)}px,0,0)`);
        const k0 = clamp((t - .5) / .42), k = 1 - (1 - k0) * (1 - k0);
        set(lb, dir * (1 - k) * W);
        if (t < 1) return requestAnimationFrame(frame);
        A.classList.remove('cur'); B.classList.remove('under'); B.classList.add('cur');
        clear(A); clear(B);
        cur = to; busy = false;
      };
      requestAnimationFrame(frame);
    }
    const act = () => lastAct = performance.now();
    tabs.forEach((b, i) => b.addEventListener('click', () => { act(); go(i, i > cur ? 1 : -1); }));
    $('.arrow.next', hero).addEventListener('click', () => { act(); go(cur + 1, 1); });
    $('.arrow.prev', hero).addEventListener('click', () => { act(); go(cur - 1, -1); });
    addEventListener('keydown', e => {
      if (scrollY > innerHeight * .5) return;
      if (e.key === 'ArrowRight') { act(); go(cur + 1, 1); }
      if (e.key === 'ArrowLeft') { act(); go(cur - 1, -1); }
    });
    let px = null, py = 0;
    hero.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; });
    addEventListener('pointerup', e => {
      if (px === null) return;
      const dx = e.clientX - px, dy = e.clientY - py; px = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { act(); go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }
    });
    setInterval(() => {
      const r = hero.getBoundingClientRect();
      if (document.hidden || body.classList.contains('pre') || performance.now() - lastAct < 9000 || scrollY > innerHeight * .4) return;
      go(cur + 1, 1);
    }, 5200);
    addEventListener('resize', () => underline(cur));
    underline(0);
    enterHero = () => {
      underline(0);
      if (RM) return;
      body.classList.add('hero-enter');
      enterTimer = setTimeout(() => body.classList.remove('hero-enter'), 1500);
      const prod = $('.l-prod', slides[0]);
      if (prod) prod.animate(
        [{ opacity: 0, transform: 'translate3d(0, 28px, 0) scale(.97)' }, { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }],
        { duration: 1000, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    };
  }

  /* ---------- preloader (Auerevo-style staggered dissolve + quartic progress) ---------- */
  const intro = $('.intro');
  let fallback, alive = true;
  const finish = () => {
    alive = false;
    clearTimeout(fallback);
    if (!body.classList.contains('pre')) return;
    body.classList.remove('pre', 'locked');
    if (intro) {
      intro.classList.add('out');
      setTimeout(() => {
        const vid = $('video', intro);
        if (vid) vid.pause();
        intro.remove();
      }, 920);
    }
    enterHero();
  };
  if (intro && !RM) {
    body.classList.add('locked');
    const vid = $('video', intro);
    if (vid) {
      vid.muted = true;
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    const barFill = $('.intro-bar b', intro), pctEl = $('.intro-pct', intro), statEl = $('.intro-stat', intro);
    const MSGS = ['Awakening classical wisdom', 'Infusing pure botanicals', 'Refining Rasayana purity', 'Pure herbs · Timeless wisdom'];
    let msgIdx = 0;
    const setMsg = i => {
      if (!statEl || i === msgIdx) return;
      msgIdx = i;
      statEl.classList.add('swap');
      setTimeout(() => {
        if (!statEl) return;
        statEl.textContent = MSGS[msgIdx];
        statEl.classList.remove('swap');
      }, 180);
    };
    const DUR = 1850, t0 = performance.now();
    const tick = now => {
      if (!alive) return;
      const p = clamp((now - t0) / DUR);
      const eased = 1 - Math.pow(1 - p, 4); // quartic ease-out
      if (barFill) barFill.style.setProperty('--p', eased.toFixed(4));
      if (pctEl) pctEl.textContent = Math.round(eased * 100) + '%';
      if (p >= 1) {
        setMsg(3);
        setTimeout(finish, 260);
        return;
      }
      setMsg(Math.min(2, Math.floor(p * 3)));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    fallback = setTimeout(finish, 3200);
    const skip = $('.skip', intro);
    if (skip) skip.addEventListener('click', finish);
  } else {
    if (intro) intro.remove();
    body.classList.remove('pre', 'locked');
    requestAnimationFrame(enterHero);
  }

  /* ---------- product wheel ---------- */
  const wheel = $('.wheel');
  if (wheel) {
    const sec = wheel.closest('.wheel-sec'), items = $$('.w-item', wheel), imgs = $$('.w-center img', wheel), panels = $$('.w-panel', sec), n = items.length;
    const cnt = $('.w-ctrl .count b', sec);
    let step = 0, touched = 0;
    const show = () => {
      const i = ((step % n) + n) % n;
      wheel.style.setProperty('--rot', (-step * 360 / n) + 'deg');
      items.forEach((it, j) => it.setAttribute('aria-current', j === i));
      imgs.forEach((im, j) => im.classList.toggle('on', j === i));
      panels.forEach((p, j) => p.classList.toggle('on', j === i));
      sec.style.setProperty('--wc', items[i].dataset.c);
      cnt.textContent = String(i + 1).padStart(2, '0');
    };
    const to = i => { const c = ((step % n) + n) % n; let d = i - c; if (d > n / 2) d -= n; if (d < -n / 2) d += n; step += d; show(); };
    items.forEach((it, i) => it.addEventListener('click', () => { touched = performance.now(); to(i); }));
    $('.w-next', sec).addEventListener('click', () => { touched = performance.now(); step++; show(); });
    $('.w-prev', sec).addEventListener('click', () => { touched = performance.now(); step--; show(); });
    let vis = false;
    new IntersectionObserver(e => vis = e[0].isIntersecting, { threshold: .4 }).observe(sec);
    setInterval(() => { if (vis && !document.hidden && !RM && performance.now() - touched > 9000) { step++; show(); } }, 4200);
    show();
  }

  /* ---------- tilt cards ---------- */
  if (matchMedia('(pointer:fine)').matches && !RM) $$('.pcard').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `translateY(-8px) perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  /* ---------- faq: one open at a time ---------- */
  $$('details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) $$('details', d.parentElement).forEach(o => { if (o !== d) o.open = false; });
  }));

  /* ---------- contact form → WhatsApp ---------- */
  const form = $('#contact-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const msg = `Hello Shuchi Ayurveda,\n\nName: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\nSubject: ${f.get('subject')}\n\n${f.get('message')}`;
    open('https://wa.me/919998854848?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
