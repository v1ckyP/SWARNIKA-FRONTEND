/* ==========================================================================
   SWARNIKA — Fine Indian Jewellery
   Photo-First Hero Cameo, Animations, Catalog & Quick View
   ========================================================================== */
(() => {
  'use strict';

  const PRODUCTS = [
    {
      key: 'tikka',
      title: 'Surya Tikka',
      material: 'Emerald',
      url: 'assets/tikka.svg',
      photo: 'assets/photos/surya-tikka.jpg',
      isNew: false,
      bestseller: true,
      rating: '5.0 (94)',
      cat: 'TIKKA',
      group: 'Tikka',
      weight: '12.2g · 22K Gold & Polki',
      rows: [['Kundan polki', 'CRAFT'], ['Sun motif', 'DESIGN'], ['Pearl drop', 'DETAIL']],
      desc: 'A bright sun-shaped maang tikka set with uncut polki and a pearl drop.<br>Made to sit softly at the parting for weddings and festive days.'
    },
    {
      key: 'jhumka',
      title: 'Ruby Jhumka',
      material: 'Ruby',
      url: 'assets/jhumka.svg',
      photo: 'assets/photos/ruby-jhumka.jpg',
      isNew: false,
      bestseller: true,
      rating: '4.9 (128)',
      cat: 'EARRINGS',
      group: 'Earrings',
      weight: '18.4g · 22K BIS Hallmark',
      rows: [['22K gold', 'METAL'], ['Ruby drops', 'STONE'], ['Pearl fringe', 'DETAIL']],
      desc: 'Classic temple-bell jhumkas in 22K gold with ruby and pearl drops.<br>Light enough for all-day wear and graceful for every celebration.'
    },
    {
      key: 'choker',
      title: 'Kundan Choker',
      material: 'Emerald',
      url: 'assets/choker.svg',
      photo: 'assets/photos/kundan-choker.jpg',
      isNew: true,
      bestseller: true,
      rating: '4.9 (112)',
      cat: 'CHOKER',
      group: 'Necklaces',
      weight: '42.0g · Jadau Kundan',
      rows: [['Kundan work', 'CRAFT'], ['Emerald drops', 'STONE'], ['Meenakari back', 'FINISH']],
      desc: 'A close-fitting kundan choker finished with green emerald drops.<br>Hand-painted with floral meenakari on the back by Jaipur karigars.'
    },
    {
      key: 'kada',
      title: 'Raja Kada',
      material: 'Gold',
      url: 'assets/kada.svg',
      photo: 'assets/photos/raja-kada.jpg',
      isNew: false,
      bestseller: false,
      rating: '4.8 (83)',
      cat: 'BANGLES',
      group: 'Bangles',
      weight: '34.0g · Pair · 22K Gold',
      rows: [['22K gold', 'METAL'], ['Hand-carved', 'CRAFT'], ['Pair of bangles', 'SET']],
      desc: 'A royal pair of hand-carved gold kadas with subtle ruby accents.<br>Wear one for a simple look or stack both for festive occasions.'
    }
  ];

  const THEMES = {
    tikka:  { bgA: '#F2B56B', bgB: '#FCE5BD', bgDeep: '#D98F3E', glow: '#FFF2D6', ink: '#2A160C', sub: '#613A1D', esp: '#2E170B', gold: '#F7CA74', burnt: '#B8541E', tip: '#E8963A', pale: '#FFF4DF', sh: '#6A3310', disc: '#FBF1DF', keyInk: '#2A160C', hexS: '#2E170B' },
    jhumka: { bgA: '#EC8961', bgB: '#FBCDAA', bgDeep: '#CD5C34', glow: '#FFE2C8', ink: '#2A1A14', sub: '#5A3426', esp: '#3A1D0E', gold: '#F6A35C', burnt: '#C2461A', tip: '#FF8A3C', pale: '#FCE4D4', sh: '#78280E', disc: '#F4E9E2', keyInk: '#2A1A14', hexS: '#3A1D0E' },
    choker: { bgA: '#6FA98E', bgB: '#D8EFE2', bgDeep: '#457D63', glow: '#EDF9F2', ink: '#14291F', sub: '#2F5443', esp: '#14291F', gold: '#8BE0B7', burnt: '#226346', tip: '#4AA87E', pale: '#EBF7F0', sh: '#14291F', disc: '#E5F4EC', keyInk: '#14291F', hexS: '#14291F' },
    kada:   { bgA: '#D5AE6B', bgB: '#F7E7C8', bgDeep: '#AE843E', glow: '#FFF5E0', ink: '#36260E', sub: '#664B22', esp: '#36260E', gold: '#F2C97D', burnt: '#875B18', tip: '#CFA150', pale: '#FCF2DC', sh: '#543A10', disc: '#F8EFE0', keyInk: '#36260E', hexS: '#36260E' }
  };

  const START = 0;
  const $ = id => document.getElementById(id);
  const stage = $('showcase');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('shot=1');
  const smallMQ = matchMedia('(max-width:820px), (max-aspect-ratio:1/1)');
  const softOut = 'cubic-bezier(.22,1,.36,1)';

  let cur = START;
  let target = START;
  let busy = false;
  let queued = null;

  function createPieceImg(p) {
    const img = new Image();
    img.alt = p.title;
    img.decoding = 'async';
    img.src = p.photo || p.url;
    img.addEventListener('error', () => {
      if (img.src.endsWith(p.url)) return;
      img.classList.add('is-svg');
      img.src = p.url;
    }, { once: true });
    return img;
  }

  /* ========================================================================
     HERO SHOWCASE: THEME, GIANT HEADLINE & NON-COLLIDING ALIGNMENT
     ======================================================================== */
  function applyTheme(i, instant) {
    const t = THEMES[PRODUCTS[i].key];
    if (!t) return;
    const r = document.documentElement;
    if (instant) r.classList.add('notr');
    for (const k in t) r.style.setProperty('--' + k, t[k]);
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = t.bgA;
    if (instant) { r.offsetWidth; r.classList.remove('notr'); }
  }

  const giant = $('giant');
  let chars = [];

  function buildGiant(name) {
    giant.textContent = '';
    giant.setAttribute('aria-label', name);
    name.split(' ').forEach((word, wi) => {
      if (wi) {
        const s = document.createElement('span');
        s.className = 'sp';
        giant.appendChild(s);
      }
      const w = document.createElement('span');
      w.className = 'w';
      [...word].forEach(ch => {
        const c = document.createElement('span');
        c.className = 'ch';
        c.textContent = ch;
        w.appendChild(c);
      });
      giant.appendChild(w);
    });
    chars = [...giant.querySelectorAll('.ch')];
    fitGiant();
  }

  function unit() {
    return smallMQ.matches
      ? Math.min(innerWidth / 430, innerHeight / 860)
      : Math.min(innerWidth / 1440, innerHeight / 900);
  }

  function fitGiant() {
    const u = unit();
    if (!u) return;
    giant.style.setProperty('--gk', 1);

    if (smallMQ.matches) {
      const maxW = 390 * u;
      const curW = giant.scrollWidth;
      if (curW > maxW && curW > 0) giant.style.setProperty('--gk', (maxW / curW).toFixed(4));
      return;
    }

    const gapU = 410;
    giant.style.setProperty('--gap', (gapU * u).toFixed(1) + 'px');
    const wordEls = [...giant.querySelectorAll('.w')];
    if (wordEls.length < 2) return;
    const w1 = wordEls[0].offsetWidth;
    const w2 = wordEls[wordEls.length - 1].offsetWidth;
    const availL = (695 - gapU / 2 - 48) * u;
    const availR = (1392 - (695 + gapU / 2)) * u;
    const gk = Math.min(1, availL / (w1 || 1), availR / (w2 || 1));
    giant.style.setProperty('--gk', Math.max(0.45, gk).toFixed(4));
  }

  addEventListener('resize', fitGiant);
  document.fonts.load('900 100px PF').then(fitGiant);
  buildGiant(PRODUCTS[START].title);
  document.fonts.ready.then(fitGiant);

  let giantTok = 0;
  function swapGiant(name) {
    const tok = ++giantTok, old = chars, outStep = 16, outDur = 300;
    old.forEach((c, k) => {
      const y = getComputedStyle(c).transform;
      c.getAnimations().forEach(a => a.cancel());
      c.animate(
        [{ transform: y === 'none' ? 'translateY(0)' : y }, { transform: 'translateY(105%)' }],
        { duration: outDur, delay: k * outStep, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
      );
    });
    setTimeout(() => {
      if (tok !== giantTok) return;
      buildGiant(name);
      chars.forEach((c, k) =>
        c.animate(
          [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
          { duration: 780, delay: k * 32, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
        )
      );
    }, outDur + old.length * outStep);
  }

  function slideText(el, text) {
    el.getAnimations().forEach(a => a.cancel());
    el.animate(
      [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }],
      { duration: 240, easing: 'ease-in', fill: 'forwards' }
    ).onfinish = e => {
      el.textContent = text;
      e.target.cancel();
      el.animate(
        [{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
        { duration: 400, easing: softOut }
      );
    };
  }

  function fillInfo(i) {
    const p = PRODUCTS[i];
    $('catName').textContent = p.cat;
    p.rows.forEach((r, k) => {
      $('r' + (k + 1) + 't').textContent = r[0];
      $('r' + (k + 1) + 's').textContent = r[1];
    });
    $('desc').innerHTML = p.desc;
  }

  function swapInfo(i) {
    const p = PRODUCTS[i];
    slideText($('catName'), p.cat);
    p.rows.forEach((r, k) => {
      slideText($('r' + (k + 1) + 't'), r[0]);
      slideText($('r' + (k + 1) + 's'), r[1]);
    });
    const d = $('desc');
    d.getAnimations().forEach(a => a.cancel());
    d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = e => {
      d.innerHTML = p.desc;
      e.target.cancel();
      d.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, easing: softOut }
      );
    };
  }

  function setLabels(i) {
    const p = PRODUCTS[i];
    fillInfo(i);
    $('modelName').textContent = p.title;
    $('modelNum').textContent = String(i + 1).padStart(2, '0');
    $('cwName').textContent = p.material.toUpperCase();
    document.title = p.title + ' — SWARNIKA Fine Indian Jewellery';
  }

  function setAvatar(i) {
    const a = $('avatar');
    a.textContent = '';
    a.appendChild(createPieceImg(PRODUCTS[i]));
  }

  const float = $('shoeFloat');
  const layers = PRODUCTS.map((p, i) => {
    const d = document.createElement('div');
    d.className = 'shoe';
    const fit = document.createElement('div');
    fit.className = 'fit';
    fit.appendChild(createPieceImg(p));
    d.appendChild(fit);
    d.style.opacity = i === START ? 1 : 0;
    float.appendChild(d);
    return d;
  });

  const track = $('track');
  const thumbs = PRODUCTS.map((p, i) => {
    const b = document.createElement('button');
    b.className = 'th';
    b.setAttribute('aria-label', p.title);
    const disc = document.createElement('span');
    disc.className = 'disc';
    const mini = document.createElement('span');
    mini.className = 'mini';
    mini.appendChild(createPieceImg(p));
    disc.appendChild(mini);
    b.appendChild(disc);
    if (p.isNew) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      b.appendChild(dot);
    }
    b.addEventListener('click', () => { stopAuto(); go(i); });
    track.appendChild(b);
    return b;
  });
  setAvatar(START);

  const pill = $('pill');
  const rail = $('rail');

  function placeRail(i, animate) {
    const t = thumbs[i];
    if (!t) return;
    const cs = getComputedStyle(rail);
    const view = rail.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const max = Math.max(0, track.scrollWidth - view);
    const off = max === 0 ? -(view - track.scrollWidth) / 2 : Math.min(max, Math.max(0, t.offsetLeft + t.offsetWidth / 2 - view / 2));
    if (!animate) {
      track.style.transition = 'none';
      track.style.transform = `translateX(${-off}px)`;
      track.offsetWidth;
      track.style.transition = '';
    } else {
      track.style.transform = `translateX(${-off}px)`;
    }
  }

  function placePill(i, animate) {
    const t = thumbs[i];
    if (!t) return;
    placeRail(i, animate);
    const x = t.offsetLeft + t.offsetWidth / 2 - pill.offsetWidth / 2;
    if (animate && !reduce) {
      pill.animate(
        [{ transform: getComputedStyle(pill).transform }, { transform: `translateX(${x}px)` }],
        { duration: 700, easing: softOut, fill: 'forwards' }
      );
    }
    pill.style.transform = `translateX(${x}px)`;
  }

  function setOn(i) { thumbs.forEach((t, k) => t.classList.toggle('on', k === i)); }

  const OUT_MS = 360, IN_MS = 780;
  function go(i) {
    i = (i + PRODUCTS.length) % PRODUCTS.length;
    target = i;
    if (i === cur && !busy) return;
    if (i === cur) { queued = null; return; }
    if (busy) { queued = i; return; }
    busy = true;
    const dir = i > cur ? 1 : -1;
    const from = layers[cur], to = layers[i];
    cur = i;
    setOn(i);
    placePill(i, true);
    applyTheme(i);
    setAvatar(i);

    if (reduce) {
      from.style.opacity = 0;
      to.style.opacity = 1;
      setLabels(i);
      buildGiant(PRODUCTS[i].title);
      busy = false;
      return;
    }

    from.animate(
      [{ transform: 'translateX(0) rotate(0deg) scale(1)', opacity: 1 }, { transform: `translateX(${-dir * 28}%) rotate(${-dir * 6}deg) scale(0.92)`, opacity: 0 }],
      { duration: OUT_MS, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }
    ).onfinish = () => {
      from.style.opacity = 0;
      from.getAnimations().forEach(a => a.cancel());
    };

    to.style.opacity = 0;
    const inA = to.animate(
      [{ transform: `translateX(${dir * 28}%) rotate(${dir * 6}deg) scale(0.92)`, opacity: 0 }, { transform: 'translateX(0) rotate(0deg) scale(1)', opacity: 1 }],
      { duration: IN_MS, delay: OUT_MS, easing: softOut, fill: 'both' }
    );
    inA.onfinish = () => {
      to.style.opacity = 1;
      inA.cancel();
      busy = false;
      if (queued !== null) {
        const q = queued;
        queued = null;
        go(q);
      }
    };

    swapGiant(PRODUCTS[i].title);
    swapInfo(i);
    slideText($('cwName'), PRODUCTS[i].material.toUpperCase());
    slideText($('modelName'), PRODUCTS[i].title);
    slideText($('modelNum'), String(i + 1).padStart(2, '0'));
    document.title = PRODUCTS[i].title + ' — SWARNIKA Fine Indian Jewellery';
    $('shadow').animate(
      [{ opacity: 1 }, { opacity: 0.35, offset: 0.45 }, { opacity: 1 }],
      { duration: 1050, easing: 'ease-in-out' }
    );
  }

  function nudge(d) { go((target + d + PRODUCTS.length) % PRODUCTS.length); }
  $('prev').addEventListener('click', () => { stopAuto(); nudge(-1); });
  $('next').addEventListener('click', () => { stopAuto(); nudge(1); });

  let sx = null, sy = null;
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; }
  });
  stage.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) { stopAuto(); nudge(dx < 0 ? 1 : -1); }
  });

  const STEP_GAP = 950;
  let wLast = 0, wDir = 0, wHist = [], wArmed = true, lastReq = -1e9, wQueued = 0, wTimer = null;
  function stepScroll(dir) {
    const next = Math.min(PRODUCTS.length - 1, Math.max(0, target + dir));
    if (next === target) return;
    stopAuto();
    const now = performance.now(), wait = lastReq + STEP_GAP - now;
    if (wait <= 0) {
      lastReq = now;
      go(next);
    } else if (!wQueued) {
      wQueued = dir;
      clearTimeout(wTimer);
      wTimer = setTimeout(() => {
        const d = wQueued;
        wQueued = 0;
        lastReq = performance.now();
        const qNext = Math.min(PRODUCTS.length - 1, Math.max(0, target + d));
        if (qNext !== target) go(qNext);
      }, wait);
    }
  }

  stage.addEventListener('wheel', e => {
    if (document.querySelector('.modal.open')) return;
    const ax = Math.abs(e.deltaX), ay = Math.abs(e.deltaY);
    const isHoriz = ax > ay && ax > 8;
    const raw = isHoriz ? e.deltaX : e.deltaY;
    if (Math.abs(raw) < 4) return;
    const dir = raw > 0 ? 1 : -1;
    if (!isHoriz && scrollY > 24) return;
    if (!isHoriz && ((dir > 0 && target === PRODUCTS.length - 1) || (dir < 0 && target === 0))) return;

    e.preventDefault();
    const now = performance.now(), dt = now - wLast;
    wLast = now;
    if (dt > 140 || dir !== wDir) { wHist = []; wArmed = true; }
    wDir = dir;
    wHist.push(Math.abs(raw));
    if (wHist.length > 5) wHist.shift();
    const peak = wHist.length >= 3 && wHist[wHist.length - 1] > wHist[wHist.length - 2] * 1.4 && wHist[wHist.length - 1] > 28;
    if (wArmed || peak) { wArmed = false; stepScroll(dir); }
  }, { passive: false });

  let auto = null;
  function startAuto() {
    if (reduce) return;
    stopAuto();
    auto = setInterval(() => { if (!document.hidden && scrollY < 160) go(target + 1); }, 5200);
  }
  function stopAuto() { if (auto) { clearInterval(auto); auto = null; } }

  addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'Escape') { closeAllOverlays(); return; }
    if (document.querySelector('.modal.open')) return;
    if (e.key === 'ArrowRight') { stopAuto(); nudge(1); }
    else if (e.key === 'ArrowLeft') { stopAuto(); nudge(-1); }
  });

  /* ========================================================================
     PARALLAX + IDLE FLOAT LOOP
     ======================================================================== */
  const pxEls = [...document.querySelectorAll('.px')].map(el => ({ el, d: +el.dataset.d || 6 }));
  let mx = 0, my = 0, tx = 0, ty = 0;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduce) {
    stage.addEventListener('pointermove', e => {
      tx = e.clientX / innerWidth * 2 - 1;
      ty = e.clientY / innerHeight * 2 - 1;
    });
    stage.addEventListener('mouseleave', () => { tx = 0; ty = 0; });
  }

  let floatOn = false, ft0 = 0;
  function loop(now) {
    if (scrollY < innerHeight) {
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      const u = unit();
      if (!smallMQ.matches) {
        pxEls.forEach(({ el, d }) => {
          el.style.translate = `${(-mx * d * u).toFixed(2)}px ${(-my * d * 0.6 * u).toFixed(2)}px`;
        });
      } else {
        pxEls.forEach(({ el }) => { el.style.translate = ''; });
      }
      const t = floatOn ? (now - ft0) / 1000 : 0;
      const bob = floatOn && !reduce ? Math.sin(t * Math.PI * 2 / 4.2) : 0;
      float.style.transform = `translate3d(${(mx * 8 * u).toFixed(2)}px, ${(bob * -7 * u).toFixed(2)}px, 0) rotateY(${(mx * 8).toFixed(2)}deg) rotateX(${(-my * 5).toFixed(2)}deg)`;
      $('shadow').style.scale = `${(1 + bob * 0.05).toFixed(3)} 1`;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ========================================================================
     LOAD INTRO TIMELINE
     ======================================================================== */
  function intro() {
    applyTheme(START, true);
    setLabels(START);
    setOn(START);
    placePill(START, false);
    fitGiant();

    if (reduce) { stage.classList.remove('pre'); floatOn = false; return; }

    const A = [];
    const u = unit();
    const fade = (el, delay, dy = 14, dur = 780) =>
      el && A.push(el.animate([{ opacity: 0, transform: `translateY(${dy * u}px)` }, { opacity: 1, transform: 'none' }], { duration: dur, delay, easing: softOut, fill: 'backwards' }));

    chars.forEach((c, k) =>
      A.push(c.animate([{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }], { duration: 950, delay: 100 + k * 42, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }))
    );

    A.push($('shoeWrap').animate(
      [
        { opacity: 0, transform: 'translate(-50%,-50%) translateY(-14%) scale(.92) rotate(-4deg)' },
        { opacity: 1, offset: 0.35 },
        { opacity: 1, transform: 'translate(-50%,-50%) translateY(1.2%) scale(1.005) rotate(.4deg)', offset: 0.72 },
        { opacity: 1, transform: 'translate(-50%,-50%)' }
      ],
      { duration: 1400, delay: 320, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'backwards' }
    ));

    A.push($('shadow').animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.5,.6)' }, { opacity: 1, transform: 'translate(-50%,-50%)' }], { duration: 1200, delay: 460, easing: softOut, fill: 'backwards' }));

    fade(document.querySelector('.acct'), 580);
    fade(document.querySelector('.cat'), 660);
    [...document.querySelectorAll('.row')].forEach((r, k) => fade(r, 740 + k * 85, 12));
    fade(document.querySelector('.desc'), 940);

    const onY = smallMQ.matches ? -17 * u : -31 * u;
    [$('prev'), ...thumbs, $('next')].forEach((t, k) =>
      A.push(t.animate(
        [{ opacity: 0, transform: (t.classList.contains('on') ? `translateY(${onY}px) ` : '') + 'scale(.55)' }, { opacity: 1, transform: (t.classList.contains('on') ? `translateY(${onY}px) ` : '') + 'scale(1)' }],
        { duration: 680, delay: 720 + k * 50, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }
      ))
    );

    A.push(pill.animate([{ opacity: 0, clipPath: 'inset(60% 0 0 0 round 999px)' }, { opacity: 1, clipPath: 'inset(0 0 0 0 round 999px)' }], { duration: 680, delay: 920, easing: softOut, fill: 'backwards' }));

    stage.classList.remove('pre');
    Promise.all(A.map(a => a.finished)).then(() => { floatOn = true; ft0 = performance.now(); startAuto(); });
  }

  let started = false;
  function begin() { if (started) return; started = true; intro(); }
  Promise.race([
    Promise.all([document.fonts.ready, ...[...document.images].filter(i => i.src).slice(0, 4).map(i => i.decode().catch(() => {}))]),
    new Promise(r => setTimeout(r, 2200))
  ]).then(begin);
  setTimeout(begin, 3500);
  addEventListener('resize', () => placePill(cur, false));

  /* ========================================================================
     COLLECTION, BESTSELLERS & QUICK VIEW MODAL
     ======================================================================== */
  let activeFilter = 'All';
  function renderCollectionGrid() {
    const grid = $('collectionGrid');
    if (!grid) return;
    const list = activeFilter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.group === activeFilter);
    grid.innerHTML = list.map((p, idx) => `
      <article class="p-card reveal in" style="--rd:${idx}">
        <div class="p-media">
          <img src="${p.photo || p.url}" alt="${p.title} — ${p.cat}" loading="lazy">
          <div class="p-badges">
            ${p.isNew ? '<span class="p-tag new">New</span>' : ''}
            <span class="p-tag">${p.material}</span>
          </div>
        </div>
        <div class="p-body">
          <div class="p-cat">${p.cat}</div>
          <h3 class="p-name">${p.title}</h3>
          <p class="p-meta">${p.weight}</p>
          <div class="p-foot">
            <button class="p-btn-sm" data-qv="${p.key}">Details</button>
            <button class="p-btn-add" data-hero-jump="${p.key}">View in Showcase</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderBestSellers() {
    const grid = $('bestGrid');
    if (!grid) return;
    const best = PRODUCTS.filter(p => p.bestseller);
    grid.innerHTML = best.map(p => `
      <article class="best-card reveal in">
        <div class="best-img"><img src="${p.photo || p.url}" alt="${p.title}" loading="lazy"></div>
        <div>
          <div class="best-stars" aria-label="Rated ${p.rating}">★★★★★ <span style="color:var(--charcoal-muted);font-size:12px;letter-spacing:0">${p.rating}</span></div>
          <h3>${p.title}</h3>
          <p class="p-meta">${p.rows.map(r => r[0]).join(' · ')}</p>
          <div class="p-actions" style="margin-top:12px">
            <button class="p-btn-add" data-hero-jump="${p.key}">In Showcase</button>
            <button class="p-btn-sm" data-qv="${p.key}">Details</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderCollectionGrid();
    });
  });

  document.querySelectorAll('[data-cat-jump]').forEach(card => {
    card.addEventListener('click', e => {
      e.preventDefault();
      activeFilter = card.dataset.catJump;
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b.dataset.filter === activeFilter));
      renderCollectionGrid();
      $('collection').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  document.addEventListener('click', e => {
    const qvBtn = e.target.closest('[data-qv]');
    if (qvBtn) { openQuickView(qvBtn.dataset.qv); return; }
    const jumpBtn = e.target.closest('[data-hero-jump]');
    if (jumpBtn) {
      const idx = PRODUCTS.findIndex(p => p.key === jumpBtn.dataset.heroJump);
      if (idx !== -1) {
        closeAllOverlays();
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        setTimeout(() => { stopAuto(); go(idx); }, 250);
      }
    }
  });

  const overlay = $('overlay');
  function closeAllOverlays() {
    overlay.classList.remove('open');
    document.querySelectorAll('.modal.open').forEach(el => el.classList.remove('open'));
  }
  function openModal(id) { closeAllOverlays(); overlay.classList.add('open'); $(id).classList.add('open'); }

  overlay.addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeAllOverlays));

  function openQuickView(key) {
    const p = PRODUCTS.find(x => x.key === key);
    if (!p) return;
    $('qvBody').innerHTML = `
      <div class="qv-img"><img src="${p.photo || p.url}" alt="${p.title}"></div>
      <div>
        <div class="p-cat">${p.cat} · ${p.material}</div>
        <h3 style="font-family:'PF',serif;font-size:30px;margin:6px 0">${p.title}</h3>
        <p style="font-size:14.5px;color:var(--charcoal-muted);margin-bottom:16px">${p.desc.replace('<br>', ' ')}</p>
        <div style="display:grid;gap:8px;margin-bottom:20px;font-size:13.5px">
          ${p.rows.map(r => `<div style="display:flex;justify-content:space-between;padding:8px 12px;background:#fff;border-radius:10px;border:1px solid var(--border-gold)"><span style="color:var(--charcoal-muted)">${r[1]}</span><strong>${r[0]}</strong></div>`).join('')}
        </div>
        <button class="btn-primary" data-hero-jump="${p.key}">View in Showcase</button>
      </div>`;
    openModal('qvModal');
  }

  const mobileNav = $('mobileNav');
  $('mobileMenuBtn').addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    $('mobileMenuBtn').setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    $('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  }));

  function updateTopbar() {
    const show = scrollY >= Math.max(120, stage.offsetHeight * 0.72);
    $('topbar').classList.toggle('visible', show);
    if (!show && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      $('mobileMenuBtn').setAttribute('aria-expanded', 'false');
    }
  }
  addEventListener('scroll', updateTopbar, { passive: true });
  updateTopbar();

  $('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = $('newsletterEmail').value.trim();
    const msg = $('newsletterMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = 'Please enter a valid email address.';
      return;
    }
    msg.textContent = `Thank you — ${email} is subscribed to Swarnika Private Previews.`;
    $('newsletterForm').reset();
  });

  document.querySelectorAll('.cat-grid, .story-pillars, .review-grid').forEach(group => {
    [...group.querySelectorAll('.reveal')].forEach((el, idx) => el.style.setProperty('--rd', idx));
  });
  if (reduce) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' }), 80);
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  renderCollectionGrid();
  renderBestSellers();
})();
