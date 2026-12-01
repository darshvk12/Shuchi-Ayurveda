/* Shuchi Ayurveda — Quick View, Filters, Comparison, 3D Viewer, Wellness Finder, Herb Explorer */
(() => {
  const CAT = window.SA_CATALOG;
  if (!CAT) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const byId = id => CAT.products.find(p => p.id === id);

  /* ---------- Modal Shell ---------- */
  const modal = $('#sa-modal'), modalBody = $('#sa-modal-body');
  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modalBody.innerHTML = '';
    document.body.classList.remove('locked');
  };
  const openModal = (html, wide = false) => {
    if (!modal || !modalBody) return;
    modal.classList.toggle('wide', wide);
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.classList.add('locked');
    const closeBtn = $('.sa-modal-x', modal);
    if (closeBtn) closeBtn.focus();
  };
  if (modal) {
    $$('[data-modal-close]', modal).forEach(el => el.addEventListener('click', closeModal));
    addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  /* ---------- Quick View ---------- */
  const openQuickView = id => {
    const p = byId(id);
    if (!p) return;
    const ingr = p.ingr.slice(0, 4).map(i => `<li><b>${esc(i.name)}</b><span>${esc(i.botanical)}</span></li>`).join('');
    const chips = [p.pack, ...p.chips].map(c => `<li>${esc(c)}</li>`).join('');
    const moreCount = Math.max(0, p.ingr.length - 4);
    openModal(`
      <div class="qv-grid" style="--c1:${esc(p.c1)};--c2:${esc(p.c2)};--acc:${esc(p.acc)}">
        <div class="qv-media"><img src="assets/img/p-${esc(p.id)}.webp" alt="${esc(p.name)}"></div>
        <div class="qv-info">
          <span class="eyebrow">${esc(p.cat)}</span>
          <h2 id="sa-modal-title">${esc(p.name)}</h2>
          <p class="qv-tag">${esc(p.tagline)}</p>
          <ul class="qv-chips">${chips}</ul>
          <div class="qv-sec"><small>Key botanicals</small><ul class="qv-ingr">${ingr}</ul>${moreCount ? `<p class="qv-more">+ ${moreCount} more classical ingredients on product page</p>` : ''}</div>
          <div class="qv-sec"><small>Daily ritual</small><p class="qv-dose">${esc(p.dosage)}</p></div>
          <div class="btns">
            <a class="btn" href="${esc(p.file)}">View full formulation</a>
            <a class="btn ghost" href="${esc(p.amazon)}" target="_blank" rel="noopener">Buy on Amazon</a>
          </div>
        </div>
      </div>`);
  };
  document.addEventListener('click', e => {
    const qv = e.target.closest('[data-qv]');
    if (qv) { e.preventDefault(); openQuickView(qv.dataset.qv); }
  });

  /* ---------- Product Page 3D Viewer ---------- */
  const stage = $('[data-3d]');
  if (stage) {
    const img = $('img', stage), shine = $('.pshot-shine', stage);
    const ui = stage.parentElement.querySelector('.pshot-ui');
    const spinBtn = ui && $('[data-3d-spin]', ui);
    const zoomBtn = ui && $('[data-3d-zoom]', ui);
    const resetBtn = ui && $('[data-3d-reset]', ui);
    let rx = 0, ry = 0, trx = 0, tryy = 0, zoom = 1, spinning = false, dragging = false, sx = 0, sy = 0, brx = 0, bry = 0;

    const render = (t = 0) => {
      if (spinning && !dragging && !RM) {
        tryy = Math.sin(t / 1100) * 18;
        trx = Math.cos(t / 1400) * 6;
      }
      rx += (trx - rx) * .12;
      ry += (tryy - ry) * .12;
      if (img) {
        img.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${zoom})`;
      }
      if (shine) {
        const px = 50 + ry * 1.4, py = 50 - rx * 1.6;
        shine.style.background = `radial-gradient(circle at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255,255,255,.18), transparent 55%)`;
      }
      requestAnimationFrame(render);
    };
    if (!RM) requestAnimationFrame(render);

    stage.addEventListener('pointerdown', e => {
      dragging = true; sx = e.clientX; sy = e.clientY; brx = trx; bry = tryy;
      stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      if (dragging) {
        tryy = clamp(bry + (e.clientX - sx) * .22, -26, 26);
        trx = clamp(brx - (e.clientY - sy) * .18, -18, 18);
      } else if (!spinning && e.pointerType === 'mouse') {
        const nx = (e.clientX - r.left) / r.width * 2 - 1;
        const ny = (e.clientY - r.top) / r.height * 2 - 1;
        tryy = nx * 16; trx = -ny * 11;
      }
    });
    const endDrag = () => { dragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerleave', () => { dragging = false; if (!spinning) { trx = 0; tryy = 0; } });

    if (spinBtn) spinBtn.addEventListener('click', () => {
      spinning = !spinning;
      spinBtn.setAttribute('aria-pressed', spinning);
      stage.classList.toggle('spinning', spinning);
      if (!spinning) { trx = 0; tryy = 0; }
    });
    if (zoomBtn) zoomBtn.addEventListener('click', () => {
      zoom = zoom > 1 ? 1 : 1.32;
      zoomBtn.setAttribute('aria-pressed', zoom > 1);
      stage.classList.toggle('zoomed', zoom > 1);
      if (RM && img) img.style.transform = `scale(${zoom})`;
    });
    if (resetBtn) resetBtn.addEventListener('click', () => {
      spinning = false; zoom = 1; trx = 0; tryy = 0;
      if (spinBtn) spinBtn.setAttribute('aria-pressed', 'false');
      if (zoomBtn) zoomBtn.setAttribute('aria-pressed', 'false');
      stage.classList.remove('spinning', 'zoomed');
      if (RM && img) img.style.transform = '';
    });
  }

  /* ---------- Category Filters & Comparison (products.html) ---------- */
  const grid = $('#pgrid');
  if (grid) {
    const filters = $$('[data-filter]');
    const cards = $$('.pcard', grid);
    const applyFilter = key => {
      filters.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === key));
      cards.forEach(c => {
        const show = key === 'all' || c.dataset.form === key;
        c.hidden = !show;
        if (show) c.classList.add('in');
      });
    };
    filters.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
    if (location.hash.startsWith('#filter=')) {
      const f = location.hash.slice(8);
      if (['all', 'combo', 'syrup', 'single'].includes(f)) applyFilter(f);
    }

    let selected = [];
    const tray = $('#cmp-tray'), trayTxt = $('#cmp-tray-txt'), goBtn = $('#cmp-go'),
      topBtn = $('#cmp-open-top'), topCnt = $('#cmp-count'), clearBtn = $('#cmp-clear');

    const syncCompare = () => {
      $$('[data-cmp]', grid).forEach(b => {
        const on = selected.includes(b.dataset.cmp);
        b.setAttribute('aria-pressed', on);
        b.textContent = on ? '✓ Selected' : '+ Compare';
      });
      if (topCnt) topCnt.textContent = selected.length;
      if (topBtn) topBtn.disabled = selected.length < 2;
      if (tray) tray.hidden = selected.length === 0;
      if (goBtn) goBtn.disabled = selected.length < 2;
      if (trayTxt) {
        const names = selected.map(id => byId(id)?.name).filter(Boolean).join(' · ');
        trayTxt.textContent = selected.length < 2
          ? `${names} — select 1 more to compare`
          : `Comparing ${selected.length}: ${names}`;
      }
    };

    const openCompare = () => {
      const items = selected.map(byId).filter(Boolean);
      if (items.length < 2) return;
      const head = items.map(p => `<th><div class="cmp-h" style="--c1:${esc(p.c1)};--c2:${esc(p.c2)}"><img src="assets/img/p-${esc(p.id)}.webp" alt=""><b>${esc(p.name)}</b><small>${esc(p.cat)}</small></div></th>`).join('');
      const row = (label, fn) => `<tr><th>${esc(label)}</th>${items.map(p => `<td>${fn(p)}</td>`).join('')}</tr>`;
      openModal(`
        <div class="cmp-wrap">
          <span class="eyebrow">Side-by-side comparison</span>
          <h2 id="sa-modal-title" class="cmp-title">Compare <em>formulations</em></h2>
          <div class="cmp-scroll"><table class="cmp-tbl">
            <thead><tr><th>Attribute</th>${head}</tr></thead>
            <tbody>
              ${row('Format & Pack', p => `<b>${esc(p.formType)}</b><br><span>${esc(p.pack)}</span>`)}
              ${row('Key Benefits', p => `<ul class="cmp-ul">${p.hl.map(h => `<li>${esc(h)}</li>`).join('')}</ul>`)}
              ${row('Key Botanicals', p => p.ingr.slice(0, 5).map(i => esc(i.name)).join(', '))}
              ${row('Ideal For', p => `<ul class="cmp-ul">${p.who.slice(0, 3).map(w => `<li>${esc(w)}</li>`).join('')}</ul>`)}
              ${row('Daily Dosage', p => esc(p.dosage))}
              ${row('Action', p => `<div class="cmp-acts"><a class="btn" href="${esc(p.file)}">Explore</a><a class="btn ghost" href="${esc(p.amazon)}" target="_blank" rel="noopener">Amazon</a></div>`)}
            </tbody>
          </table></div>
        </div>`, true);
    };

    grid.addEventListener('click', e => {
      const b = e.target.closest('[data-cmp]');
      if (!b) return;
      e.preventDefault();
      const id = b.dataset.cmp;
      if (selected.includes(id)) {
        selected = selected.filter(x => x !== id);
      } else {
        if (selected.length >= 3) selected.shift();
        selected.push(id);
      }
      syncCompare();
    });
    if (goBtn) goBtn.addEventListener('click', openCompare);
    if (topBtn) topBtn.addEventListener('click', openCompare);
    if (clearBtn) clearBtn.addEventListener('click', () => { selected = []; syncCompare(); });
    syncCompare();
  }

  /* ---------- Interactive Herb Explorer (index.html) ---------- */
  const openHerb = idx => {
    const h = CAT.herbs.find(x => x.index === Number(idx));
    if (!h) return;
    const prods = h.products.map(byId).filter(Boolean);
    const cards = prods.map(p => `
      <a class="hm-prod" href="${esc(p.file)}" style="--c1:${esc(p.c1)};--c2:${esc(p.c2)}">
        <img src="assets/img/p-${esc(p.id)}.webp" alt="${esc(p.name)}">
        <div><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${esc(p.pack)}</small></div>
      </a>`).join('');
    openModal(`
      <div class="hm-wrap">
        <span class="eyebrow">Classical Botanical Profile</span>
        <h2 id="sa-modal-title">${esc(h.name)}</h2>
        <p class="hm-bot">${esc(h.botanical)}</p>
        <p class="hm-desc">${esc(h.desc)}</p>
        <div class="hm-sub">Found in Shuchi Ayurveda formulations</div>
        <div class="hm-prods">${cards}</div>
      </div>`);
  };
  document.addEventListener('click', e => {
    const hb = e.target.closest('[data-herb]');
    if (!hb) return;
    if (e.target.closest('.hrow.dragging')) return;
    e.preventDefault();
    openHerb(hb.dataset.herb);
  });

  /* ---------- Wellness Finder (index.html#finder) ---------- */
  const finder = $('#sa-finder');
  if (finder) {
    const GOALS = [
      { id: 'heartiva', label: 'Heart & Circulation', sub: 'Cardiac tone, rhythm & stamina' },
      { id: 'urotiva', label: 'Kidney & Urinary Balance', sub: 'Stone flush, cooling & smooth flow' },
      { id: 'fitova', label: 'Metabolism & Weight Care', sub: 'Ignite Agni & reduce bloating' },
      { id: 'manthrill', label: 'Male Vitality & Stamina', sub: 'Energy, Tejas & daily Rasayana' },
      { id: 'shenity', label: 'Menstrual & Cycle Harmony', sub: 'Hormone-free monthly balance' },
      { id: 'hairnova', label: 'Hair & Scalp Revival', sub: 'Root nourishment & cooling oil' },
    ];
    const FORMATS = [
      { id: 'any', label: 'Any format', sub: 'Recommend best match' },
      { id: 'combo', label: 'Syrup + Tablets Combo', sub: 'Dual internal support' },
      { id: 'syrup', label: 'Herbal Syrup', sub: 'Easy liquid decoction' },
      { id: 'single', label: 'Capsules or Hair Oil', sub: 'Targeted daily ritual' },
    ];
    const PRIORITIES = [
      { id: 'balance', label: 'Targeted Balance', sub: 'Address a specific concern' },
      { id: 'daily', label: 'Daily Rasayana', sub: 'Long-term strength & prevention' },
      { id: 'reset', label: 'Stress & Lifestyle Reset', sub: 'Counter modern routine fatigue' },
    ];
    let step = 0, ans = { goal: 'heartiva', format: 'any', priority: 'balance' };

    const pickMatch = () => {
      const primary = byId(ans.goal) || CAT.products[0];
      if (ans.format === 'any' || primary.form === ans.format) {
        const pair = byId(primary.related[0]) || CAT.products[1];
        return { primary, pair, reason: `Aligned with your ${primary.concern.toLowerCase()} goal.` };
      }
      const alt = CAT.products.find(p => p.form === ans.format) || primary;
      return { primary, pair: alt, reason: `Best match for ${primary.concern.toLowerCase()}, paired with a ${alt.formType.toLowerCase()} option.` };
    };

    const renderFinder = () => {
      if (step < 3) {
        const cfg = [
          { k: 'goal', q: '01 / 03 — What is your primary wellness focus?', opts: GOALS },
          { k: 'format', q: '02 / 03 — Which daily format do you prefer?', opts: FORMATS },
          { k: 'priority', q: '03 / 03 — What matters most in your routine?', opts: PRIORITIES },
        ][step];
        finder.innerHTML = `
          <div class="f-prog"><span style="width:${((step + 1) / 3 * 100).toFixed(0)}%"></span></div>
          <h3 class="f-q">${cfg.q}</h3>
          <div class="f-opts">${cfg.opts.map(o => `
            <button type="button" class="f-opt${ans[cfg.k] === o.id ? ' on' : ''}" data-fk="${cfg.k}" data-fv="${o.id}">
              <b>${esc(o.label)}</b><small>${esc(o.sub)}</small>
            </button>`).join('')}
          </div>
          <div class="f-nav">
            ${step > 0 ? '<button type="button" class="btn ghost" data-fprev>← Back</button>' : '<span></span>'}
            <button type="button" class="btn" data-fnext>${step === 2 ? 'See my match →' : 'Next step →'}</button>
          </div>`;
      } else {
        const { primary, pair, reason } = pickMatch();
        finder.innerHTML = `
          <div class="f-res">
            <div class="f-res-img" style="--c1:${esc(primary.c1)};--c2:${esc(primary.c2)}">
              <img src="assets/img/p-${esc(primary.id)}.webp" alt="${esc(primary.name)}">
            </div>
            <div class="f-res-info">
              <span class="eyebrow">Recommended Formulation</span>
              <h3>${esc(primary.name)}</h3>
              <p class="f-reason">${esc(reason)} ${esc(primary.tagline)}</p>
              <ul class="f-hl">${primary.hl.map(h => `<li>${esc(h)}</li>`).join('')}<li>${esc(primary.pack)}</li></ul>
              <div class="btns">
                <a class="btn" href="${esc(primary.file)}">Explore ${esc(primary.name)}</a>
                <button type="button" class="btn ghost" data-qv="${esc(primary.id)}">Quick View</button>
                <button type="button" class="f-redo" data-fredo>Retake guide</button>
              </div>
              <div class="f-pair">Complementary pairing: <a href="${esc(pair.file)}"><b>${esc(pair.name)}</b></a> (${esc(pair.cat)})</div>
            </div>
          </div>`;
      }
    };

    finder.addEventListener('click', e => {
      const opt = e.target.closest('[data-fk]');
      if (opt) { ans[opt.dataset.fk] = opt.dataset.fv; renderFinder(); return; }
      if (e.target.closest('[data-fnext]')) { step++; renderFinder(); return; }
      if (e.target.closest('[data-fprev]')) { step = Math.max(0, step - 1); renderFinder(); return; }
      if (e.target.closest('[data-fredo]')) { step = 0; renderFinder(); }
    });
    renderFinder();
  }

  /* ---------- Editorial Reviews Spotlight (index.html#testimonials) ---------- */
  const revStage = $('#rev-stage');
  if (revStage) {
    const items = $$('.rev-item', revStage);
    const rows = $$('.rev-row', revStage);
    const idxEl = $('#rev-idx');
    let cur = 0;
    const show = i => {
      cur = (i + items.length) % items.length;
      items.forEach((el, j) => el.classList.toggle('on', j === cur));
      rows.forEach((b, j) => {
        b.classList.toggle('on', j === cur);
        b.setAttribute('aria-pressed', j === cur);
      });
      if (idxEl) idxEl.textContent = String(cur + 1).padStart(2, '0');
    };
    rows.forEach((b, j) => b.addEventListener('click', () => show(j)));
    const prev = $('#rev-prev'), next = $('#rev-next');
    if (prev) prev.addEventListener('click', () => show(cur - 1));
    if (next) next.addEventListener('click', () => show(cur + 1));
  }

  /* ---------- About Dossier Accordion (index.html#about) ---------- */
  const dossier = $('#about-dossier');
  if (dossier) {
    const rows = $$('.dos-row', dossier);
    const openDos = idx => rows.forEach((r, j) => {
      const on = j === idx;
      r.classList.toggle('on', on);
      r.setAttribute('aria-expanded', on);
    });
    rows.forEach((r, j) => {
      r.addEventListener('click', () => openDos(j));
    });
  }

  /* ---------- Interactive Apothecary Herbarium (index.html#herbs) ---------- */
  const herbarium = $('#herbarium');
  if (herbarium && CAT.herbs.length) {
    const plate = $('#herb-plate'), idxEl = $('#hp-idx'), botEl = $('#hp-bot'),
      nameEl = $('#hp-name'), descEl = $('#hp-desc'), prodsEl = $('#hp-prods'),
      moreBtn = $('#hp-more'), tabs = $$('[data-herb-tab]', herbarium);
    let hcur = 0;

    const showHerb = i => {
      hcur = (i + CAT.herbs.length) % CAT.herbs.length;
      const h = CAT.herbs[hcur], prim = byId(h.primary) || CAT.products[0];
      if (plate) {
        plate.style.setProperty('--c1', prim.c1);
        plate.style.setProperty('--c2', prim.c2);
        plate.style.setProperty('--acc', prim.acc);
        plate.style.setProperty('--hr', `${(hcur * 28 - 14)}deg`);
      }
      if (idxEl) idxEl.textContent = `Specimen ${String(hcur + 1).padStart(2, '0')} / ${String(CAT.herbs.length).padStart(2, '0')}`;
      if (botEl) botEl.textContent = h.botanical;
      if (nameEl) nameEl.textContent = h.name;
      if (descEl) descEl.textContent = h.desc;
      if (moreBtn) moreBtn.dataset.herb = String(hcur);
      if (prodsEl) {
        prodsEl.innerHTML = h.products.map(byId).filter(Boolean).map(p => `
          <a class="hp-prod" href="${esc(p.file)}">
            <img src="assets/img/p-${esc(p.id)}.webp" alt="">
            <span><b>${esc(p.name)}</b><span>${esc(p.cat)}</span></span>
          </a>`).join('');
      }
      tabs.forEach((t, j) => {
        const on = j === hcur;
        t.classList.toggle('on', on);
        t.setAttribute('aria-selected', on);
      });
    };

    tabs.forEach((t, j) => t.addEventListener('click', () => showHerb(j)));
    const hpPrev = $('#hp-prev'), hpNext = $('#hp-next');
    if (hpPrev) hpPrev.addEventListener('click', () => showHerb(hcur - 1));
    if (hpNext) hpNext.addEventListener('click', () => showHerb(hcur + 1));
    if (plate && !RM) {
      plate.addEventListener('pointermove', e => {
        const r = plate.getBoundingClientRect();
        plate.style.setProperty('--hx', `${(-((e.clientY - r.top) / r.height * 2 - 1) * 5).toFixed(2)}deg`);
        plate.style.setProperty('--hy', `${(((e.clientX - r.left) / r.width * 2 - 1) * 6).toFixed(2)}deg`);
      });
      plate.addEventListener('pointerleave', () => {
        plate.style.setProperty('--hx', '0deg');
        plate.style.setProperty('--hy', '0deg');
      });
    }
    showHerb(0);
  }
})();
