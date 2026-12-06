/* =========================================================
   二十岁邀请函 · 交互
   ========================================================= */
(function () {
  'use strict';

  const Flowers = window.InviteFlowers;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const params = new URLSearchParams(location.search);

  const FLAVOR_NAMES = { strawberry: '草莓云朵', cocoa: '可可夜空', matcha: '抹茶森林' };
  const RING_NAMES = { gold: '蜜桃金环', silver: '月光银环', aurora: '极光蓝环' };

  function cleanName(value) {
    const text = String(value || '')
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return Array.from(text).slice(0, 16).join('');
  }

  function getInitialName() {
    return cleanName(params.get('to') || params.get('name')) || '亲爱的你';
  }

  const state = {
    name: getInitialName(),
    seed: params.get('s') || 'twenty-2026',
    flower: null,
    response: null,
    stage: 'cover',
    cake: {
      flavor: 'strawberry',
      ring: 'gold',
      toppings: new Set(['berry', 'star'])
    },
    labStep: 1,
    bakeTimers: [],
    bakeDone: false,
    opened: false
  };

  state.flower = Flowers.getFlower(params.get('g')) || Flowers.pickFlower(state.seed + '|' + state.name);

  function applyName(name, updateUrl = true) {
    const next = cleanName(name) || '亲爱的你';
    state.name = next;
    $$('[data-name]').forEach(el => { el.textContent = next; });
    document.body.classList.toggle('long-guest-name', Array.from(next).length > 8);
    document.title = next === '亲爱的你' ? '写给你的二十岁邀请函' : `写给${next}的二十岁邀请函`;
    if (updateUrl) {
      const url = new URL(location.href);
      if (next === '亲爱的你') url.searchParams.delete('to');
      else url.searchParams.set('to', next);
      try { history.replaceState(null, '', url); } catch (_) { /* file:// */ }
    }
  }

  function setStage(name) {
    $$('.stage').forEach(stage => {
      const active = stage.dataset.stage === name;
      stage.classList.toggle('is-active', active);
      stage.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active) stage.scrollTop = 0;
    });
    state.stage = name;
    window.scrollTo(0, 0);
  }

  function makeDust() {
    const dust = $('#dust');
    if (!dust) return;
    for (let i = 0; i < 18; i++) {
      const m = document.createElement('span');
      m.className = 'mote';
      m.style.left = `${6 + Math.random() * 88}%`;
      m.style.top = `${18 + Math.random() * 65}%`;
      m.style.animationDuration = `${9 + Math.random() * 11}s`;
      m.style.animationDelay = `${-Math.random() * 18}s`;
      const scale = .6 + Math.random() * 1.4;
      m.style.transform = `scale(${scale})`;
      dust.appendChild(m);
    }
  }

  /* ---------------- 音乐 ---------------- */
  const audio = $('#bgm');
  const musicBtn = $('#musicToggle');
  let musicWanted = localStorage.getItem('invite-music') !== 'off';
  let fadeTimer = null;
  let firstGestureBound = false;

  function updateMusicUI() {
    const playing = audio && !audio.paused;
    musicBtn.classList.toggle('is-playing', playing);
    musicBtn.classList.toggle('is-muted', !musicWanted || !playing);
    musicBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    musicBtn.setAttribute('aria-label', playing ? '关闭背景音乐《浆果》' : '播放背景音乐《浆果》');
  }

  function fadeTo(target, ms = 700) {
    if (!audio) return;
    clearInterval(fadeTimer);
    const start = audio.volume;
    const t0 = performance.now();
    fadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * p));
      if (p >= 1) {
        audio.volume = target;
        clearInterval(fadeTimer);
      }
    }, 30);
  }

  function playMusic() {
    if (!audio || !musicWanted) return;
    audio.volume = 0.52;
    const p = audio.play();
    if (p && p.then) {
      p.then(() => {
        audio.volume = 0.52;
        updateMusicUI();
      }).catch(() => updateMusicUI());
    }
  }

  function toggleMusic() {
    if (!audio) return;
    if (audio.paused || !musicWanted) {
      musicWanted = true;
      localStorage.setItem('invite-music', 'on');
      audio.volume = 0.52;
      const p = audio.play();
      if (p && p.then) p.then(() => { audio.volume = 0.52; }).catch(() => {});
    } else {
      musicWanted = false;
      localStorage.setItem('invite-music', 'off');
      fadeTo(0, 280);
      setTimeout(() => { if (!musicWanted) audio.pause(); }, 300);
    }
    setTimeout(updateMusicUI, 80);
  }

  function bindFirstGesture() {
    if (firstGestureBound) return;
    firstGestureBound = true;
    const handler = (event) => {
      if (event.target.closest && event.target.closest('#musicToggle')) return;
      if (musicWanted && audio && audio.paused) playMusic();
      document.removeEventListener('pointerdown', handler, true);
      document.removeEventListener('touchstart', handler, true);
    };
    document.addEventListener('pointerdown', handler, true);
    document.addEventListener('touchstart', handler, true);
  }

  if (musicBtn) musicBtn.addEventListener('click', toggleMusic);
  if (audio) {
    audio.addEventListener('play', updateMusicUI);
    audio.addEventListener('pause', updateMusicUI);
    audio.addEventListener('error', updateMusicUI);
    updateMusicUI();
    if (musicWanted) {
      audio.volume = 0.52;
      audio.play().then(() => {
        audio.volume = 0.52;
        updateMusicUI();
      }).catch(() => {
        bindFirstGesture();
      });
    }
  }
  if (audio && !musicWanted) audio.pause();

  /* ---------------- 封面 ---------------- */
  const cover = $('[data-stage="cover"]');
  const envelope = $('#openInvite');

  function openInvitation() {
    if (state.opened) return;
    state.opened = true;
    if (musicWanted && audio && audio.paused) playMusic();
    envelope.classList.add('opening');
    cover.classList.add('opening');
    setTimeout(() => setStage('letter'), 760);
  }

  envelope.addEventListener('click', openInvitation);
  $('#openHint').addEventListener('click', openInvitation);

  /* ---------------- 名字 ---------------- */
  const nameModal = $('#nameModal');
  const nameInput = $('#nameInput');

  function openNameModal() {
    nameInput.value = state.name === '亲爱的你' ? '' : state.name;
    nameModal.hidden = false;
    setTimeout(() => nameInput.focus({ preventScroll: true }), 120);
  }

  function closeNameModal() {
    nameModal.hidden = true;
  }

  $('#editName').addEventListener('click', openNameModal);
  $$('[data-close-modal]').forEach(el => el.addEventListener('click', closeNameModal));
  $('#nameForm').addEventListener('submit', (e) => {
    e.preventDefault();
    applyName(nameInput.value);
    closeNameModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !nameModal.hidden) closeNameModal();
  });

  /* ---------------- 接受 / 婉拒 ---------------- */
  function chooseResponse(response) {
    state.response = response;
    const stage = $('[data-stage="response"]');
    stage.dataset.response = response;
    if (response === 'yes') {
      $('#responseEyebrow').textContent = 'YOU SAID YES';
      $('#responseTitle').innerHTML = '太好了，<br>我把这个夜晚留给你。';
      $('#responseText').textContent = '二十岁的第一颗小星球，想和你一起完成。';
    } else {
      $('#responseEyebrow').textContent = 'A SWEET RAIN CHECK';
      $('#responseTitle').innerHTML = '没关系，<br>见字如面也很好。';
      $('#responseText').textContent = '虽然不能见面，还是想把这份甜留给你。';
    }
    setStage('response');
  }

  $('#acceptBtn').addEventListener('click', () => chooseResponse('yes'));
  $('#declineBtn').addEventListener('click', () => chooseResponse('no'));

  $('#nextBtn').addEventListener('click', () => {
    const title = $('#planetTitle');
    const note = $('#planetNote');
    if (state.response === 'no') {
      if (title) title.innerHTML = '做一颗只属于你的小星球，<br>把没来得及说的祝福放进去。';
      if (note) note.textContent = '不能见面，也把这份甜留给你';
    } else {
      if (title) title.innerHTML = '先做一颗小星球，<br>把今晚的愿望放进去。';
      if (note) note.textContent = '从口味到星环，都由你决定';
    }
    setStage('planet');
  });

  $('#startCake').addEventListener('click', () => {
    setStage('lab');
    setLabStep(1);
  });

  /* ---------------- 蛋糕 SVG ---------------- */
  function cakeSVG(cake, options = {}) {
    const uid = 'cake' + Math.random().toString(36).slice(2, 8);
    const toppings = cake.toppings || new Set();
    const showPiping = !!options.piping;
    const flavor = cake.flavor || 'strawberry';
    const ring = cake.ring || 'gold';

    const layers = [
      { cls: 'layer-1', top: 282, bottom: 360, rx: 138, ry: 37 },
      { cls: 'layer-2', top: 224, bottom: 282, rx: 116, ry: 31 },
      { cls: 'layer-3', top: 176, bottom: 224, rx: 94, ry: 26 }
    ];

    function scallopPath(left, right, top, rx) {
      const seg = (right - left) / 8;
      let d = `M${left},${top} L${right},${top} L${right},${top + 9}`;
      for (let i = 8; i > 0; i--) {
        const x0 = left + i * seg;
        const x1 = left + (i - 1) * seg;
        const dip = i % 2 === 0 ? 16 : 10;
        d += ` Q${(x0 + x1) / 2},${top + 9 + dip} ${x1},${top + 9}`;
      }
      d += ' Z';
      return d;
    }

    let layerMarkup = '';
    layers.forEach(layer => {
      const left = 240 - layer.rx;
      const right = 240 + layer.rx;
      const side = `M${left},${layer.top} L${left},${layer.bottom - 8} C${left},${layer.bottom + 8} ${left + 36},${layer.bottom + 14} 240,${layer.bottom + 14} C${right - 36},${layer.bottom + 14} ${right},${layer.bottom + 8} ${right},${layer.bottom - 8} L${right},${layer.top} Z`;
      layerMarkup += `
      <g class="cake-layer ${layer.cls}">
        <path class="cake-side" d="${side}" fill="url(#${uid}-side)" />
        <path class="cake-crumb" d="M${left + 8},${layer.bottom - 5} C${left + 50},${layer.bottom + 2} ${right - 50},${layer.bottom + 2} ${right - 8},${layer.bottom - 5}" fill="none" stroke="var(--cake-side-dark)" stroke-width="1" opacity=".3"/>
        <path class="cream-band" d="${scallopPath(left, right, layer.top, layer.rx)}" fill="var(--cream)"/>
        <ellipse class="cake-top" cx="240" cy="${layer.top}" rx="${layer.rx}" ry="${layer.ry}" fill="var(--cream)"/>
        <ellipse class="cake-rim" cx="240" cy="${layer.top}" rx="${layer.rx}" ry="${layer.ry}" fill="none" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>
        <ellipse cx="240" cy="${layer.top + 1}" rx="${layer.rx - 7}" ry="${layer.ry - 4}" fill="rgba(255,255,255,.06)"/>
      </g>`;
    });

    let berries = '';
    if (toppings.has('berry')) {
      const spots = [[174, 163, 8.5], [204, 154, 9], [240, 151, 9.5], [276, 154, 9], [306, 164, 8.5], [224, 172, 7.5], [258, 172, 7.5]];
      spots.forEach(([x, y, r], i) => {
        berries += `<g class="berry-group">
          <ellipse cx="${x}" cy="${y + r - 1}" rx="${r + 1.5}" ry="${r * .4}" fill="var(--berry-dark)" opacity=".22"/>
          <circle class="cake-berry" cx="${x}" cy="${y}" r="${r}"/>
          <circle class="cake-berry-light" cx="${x - r * .28}" cy="${y - r * .32}" r="${r * .3}"/>
          <path class="cake-berry-leaf" d="M${x},${y - r * .75} q${r * .8},-${r * .8} ${r * 1.2},-${r * .35} q-${r * .65},${r * .75} -${r * 1.2},${r * .35}Z" opacity=".9"/>
          ${i === 2 ? `<circle cx="${x + 1}" cy="${y - 1}" r="${r + 1}" fill="none" stroke="rgba(255,255,255,.18)"/>` : ''}
        </g>`;
      });
    }

    let stars = '';
    if (toppings.has('star')) {
      const pts = [[157, 185, 6], [318, 188, 5], [196, 149, 4], [286, 148, 4.5], [240, 143, 3.5], [176, 151, 3]];
      pts.forEach(([x, y, r], i) => {
        stars += `<path class="cake-star" d="M${x},${y - r} L${x + r * .28},${y - r * .28} L${x + r},${y} L${x + r * .28},${y + r * .28} L${x},${y + r} L${x - r * .28},${y + r * .28} L${x - r},${y} L${x - r * .28},${y - r * .28}Z" style="animation-delay:${-i * .36}s"/>`;
      });
    }

    let daisies = '';
    if (toppings.has('daisy')) {
      const pts = [[185, 180, 5], [296, 181, 4.5], [216, 161, 4], [266, 162, 4]];
      pts.forEach(([x, y, r], idx) => {
        daisies += `<g class="daisy-group" style="animation-delay:${-idx * .3}s">`;
        for (let i = 0; i < 5; i++) {
          const a = i * Math.PI * 2 / 5;
          daisies += `<ellipse class="cake-daisy" cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r * .72}" rx="${r * .65}" ry="${r * .4}" transform="rotate(${i * 72} ${x + Math.cos(a) * r} ${y + Math.sin(a) * r * .72})"/>`;
        }
        daisies += `<circle class="cake-daisy-center" cx="${x}" cy="${y}" r="${r * .4}"/></g>`;
      });
    }

    let candles = '';
    [194, 240, 286].forEach((x, i) => {
      const top = 96 + (i === 1 ? -3 : 0);
      candles += `
      <g class="candle">
        <ellipse class="candle-glow" cx="${x}" cy="${top + 55}" rx="20" ry="14"/>
        <rect class="candle-stick-shadow" x="${x - 1.4}" y="${top + 8}" width="4.2" height="64" rx="2"/>
        <rect class="candle-stick" x="${x - 2}" y="${top + 5}" width="3.6" height="63" rx="1.8"/>
        <path class="flame" d="M${x},${top - 10} C${x + 10},${top + 3} ${x + 6},${top + 15} ${x},${top + 16} C${x - 6},${top + 15} ${x - 10},${top + 3} ${x},${top - 10}Z"/>
        <path class="flame-core" d="M${x},${top + 1} C${x + 3.5},${top + 7} ${x + 2},${top + 13} ${x},${top + 13} C${x - 2.5},${top + 13} ${x - 3.2},${top + 7} ${x},${top + 1}Z"/>
      </g>`;
    });

    const piping = showPiping ? `
      <g class="piping-bag" transform="translate(310 34) rotate(16)">
        <path d="M0,0 L26,0 L33,62 L-8,62 Z" fill="#f6e9d1" stroke="#d5bd97" stroke-width="1"/>
        <path d="M0,0 L26,0 L22,15 L4,15 Z" fill="#e6d4b4"/>
        <path d="M33,62 L42,82 L21,74 Z" fill="#c7a777"/>
        <path d="M42,82 C51,88 55,98 53,105" fill="none" stroke="#f7ead4" stroke-width="4" stroke-linecap="round"/>
      </g>
      <path class="piping-stream-shadow" d="M158,172 C185,158 210,184 238,165 C264,148 288,180 315,167 C329,160 339,162 344,170"/>
      <path class="piping-stream" d="M158,172 C185,158 210,184 238,165 C264,148 288,180 315,167 C329,160 339,162 344,170"/>
    ` : '';

    return `
<svg class="cake-svg" viewBox="0 0 480 420" role="img" aria-label="${FLAVOR_NAMES[flavor]}蛋糕">
  <defs>
    <linearGradient id="${uid}-side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" style="stop-color:var(--cake-side-dark)"/>
      <stop offset=".24" style="stop-color:var(--cake-side)"/>
      <stop offset=".52" style="stop-color:var(--cake-side-light)"/>
      <stop offset=".78" style="stop-color:var(--cake-side)"/>
      <stop offset="1" style="stop-color:var(--cake-side-dark)"/>
    </linearGradient>
    <linearGradient id="${uid}-plate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4e4c8"/>
      <stop offset=".55" stop-color="#cab08d"/>
      <stop offset="1" stop-color="#9e8062"/>
    </linearGradient>
    <linearGradient id="${uid}-ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" style="stop-color:var(--ring-1)"/>
      <stop offset=".45" style="stop-color:var(--ring-2)"/>
      <stop offset=".7" style="stop-color:var(--ring-1)"/>
      <stop offset="1" style="stop-color:var(--ring-2)"/>
    </linearGradient>
    <linearGradient id="${uid}-flame" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff8d8"/>
      <stop offset=".45" stop-color="#ffd47c"/>
      <stop offset="1" stop-color="#e58b38"/>
    </linearGradient>
    <filter id="${uid}-blur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>

  <ellipse cx="240" cy="380" rx="184" ry="29" fill="#000" opacity=".33" filter="url(#${uid}-blur)"/>
  <g class="cake-body">
    <path class="cake-ring-back" d="M31,271 C76,202 383,192 449,250" stroke="url(#${uid}-ring)" stroke-width="8" fill="none" opacity=".28"/>
    <ellipse class="cake-plate" cx="240" cy="363" rx="172" ry="28" fill="url(#${uid}-plate)"/>
    <ellipse class="cake-plate-rim" cx="240" cy="360" rx="151" ry="19" fill="none" stroke="rgba(255,247,230,.4)" stroke-width="1.2"/>
    ${layerMarkup}
    <path class="cake-ring-front" d="M31,271 C118,346 355,331 449,250" stroke="url(#${uid}-ring)" stroke-width="9" fill="none"/>
    <path d="M31,271 C118,346 355,331 449,250" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none" opacity=".6"/>
    <path class="cake-ring-spark" style="animation-delay:-.6s" d="M68,256 l2.4,5 5,2.4 -5,2.4 -2.4,5 -2.4,-5 -5,-2.4 5,-2.4Z"/>
    <path class="cake-ring-spark" style="animation-delay:-1.8s" d="M408,265 l1.8,4 4,1.8 -4,1.8 -1.8,4 -1.8,-4 -4,-1.8 4,-1.8Z"/>
    <path class="cake-ring-spark" style="animation-delay:-1.1s" d="M345,314 l1.5,3.5 3.5,1.5 -3.5,1.5 -1.5,3.5 -1.5,-3.5 -3.5,-1.5 3.5,-1.5Z"/>
    ${stars}
    ${daisies}
    ${berries}
    <g class="candles">${candles}</g>
    ${piping}
  </g>
</svg>`;
  }

  function renderCake(el, cake, options) {
    if (!el) return;
    el.dataset.flavor = cake.flavor;
    el.dataset.ring = cake.ring;
    el.innerHTML = cakeSVG(cake, options);
  }

  function updateCakeName() {
    $('#cakeName').textContent = `${FLAVOR_NAMES[state.cake.flavor]} · ${RING_NAMES[state.cake.ring]}`;
  }

  /* ---------------- 制作步骤 ---------------- */
  function setLabStep(step) {
    state.labStep = step;
    $$('.choice-step').forEach(el => { el.hidden = Number(el.dataset.step) !== step; });
    $$('.step-dots i').forEach((el, i) => el.classList.toggle('on', i < step));
    $('#labStepLabel').textContent = `0${step} / 03`;
    const btn = $('#labNext');
    btn.querySelector('span').textContent = step === 3 ? '开始制作' : '下一步';
    btn.querySelector('i').textContent = step === 3 ? '✦' : '→';
    const sheet = $('.choice-sheet');
    if (sheet) sheet.scrollTop = 0;
  }

  function refreshChoiceUI() {
    $$('.flavor-card').forEach(el => el.classList.toggle('is-selected', el.dataset.flavor === state.cake.flavor));
    $$('.ring-card').forEach(el => el.classList.toggle('is-selected', el.dataset.ring === state.cake.ring));
    $$('.topping-chip').forEach(el => el.classList.toggle('is-selected', state.cake.toppings.has(el.dataset.topping)));
    renderCake($('#cakePreview'), state.cake);
    updateCakeName();
  }

  $$('.flavor-card').forEach(el => el.addEventListener('click', () => {
    state.cake.flavor = el.dataset.flavor;
    refreshChoiceUI();
  }));
  $$('.ring-card').forEach(el => el.addEventListener('click', () => {
    state.cake.ring = el.dataset.ring;
    refreshChoiceUI();
  }));
  $$('.topping-chip').forEach(el => el.addEventListener('click', () => {
    const key = el.dataset.topping;
    if (state.cake.toppings.has(key)) state.cake.toppings.delete(key);
    else state.cake.toppings.add(key);
    refreshChoiceUI();
  }));

  $('#labBack').addEventListener('click', () => {
    if (state.labStep > 1) setLabStep(state.labStep - 1);
    else setStage('planet');
  });

  $('#labNext').addEventListener('click', () => {
    if (state.labStep < 3) setLabStep(state.labStep + 1);
    else startBake();
  });

  /* ---------------- 制作动画 ---------------- */
  function clearBakeTimers() {
    state.bakeTimers.forEach(t => clearTimeout(t));
    state.bakeTimers = [];
  }

  function bakeLater(fn, ms) {
    state.bakeTimers.push(setTimeout(fn, ms));
  }

  function startBake() {
    setStage('bake');
    clearBakeTimers();
    state.bakeDone = false;
    const stage = $('[data-stage="bake"]');
    stage.classList.remove('is-done');
    $('#bakeEyebrow').textContent = 'MIXING STARLIGHT';
    $('#bakeTitle').innerHTML = '正在把星光<br>一层一层叠起来…';
    $('#bakeText').textContent = '面粉、奶油，还有一点偷偷许下的愿望。';
    const btn = $('#bakeContinue');
    btn.hidden = true;
    btn.querySelector('span').textContent = state.response === 'no' ? '收下这份电子蛋糕' : '领取我的礼物';
    $('#skipBake').hidden = false;

    const bakeCake = $('#bakeCake');
    bakeCake.className = 'bake-cake cake-preview';
    bakeCake.dataset.flavor = state.cake.flavor;
    bakeCake.dataset.ring = state.cake.ring;
    bakeCake.innerHTML = cakeSVG(state.cake, { piping: true });

    bakeLater(() => bakeCake.classList.add('show-1'), 160);
    bakeLater(() => bakeCake.classList.add('show-2'), 440);
    bakeLater(() => bakeCake.classList.add('show-3'), 720);
    bakeLater(() => bakeCake.classList.add('show-icing'), 1010);
    bakeLater(() => bakeCake.classList.add('show-ring'), 2050);
    bakeLater(() => bakeCake.classList.add('show-candles'), 2450);
    bakeLater(finishBake, 3100);
  }

  function finishBake() {
    if (state.bakeDone) return;
    clearBakeTimers();
    state.bakeDone = true;
    const bakeCake = $('#bakeCake');
    bakeCake.classList.add('show-1', 'show-2', 'show-3', 'show-icing', 'show-ring', 'show-candles');
    const stage = $('[data-stage="bake"]');
    stage.classList.add('is-done');
    $('#bakeEyebrow').textContent = 'MADE WITH STARLIGHT';
    $('#bakeTitle').innerHTML = '你的小星球，<br>做好了。';
    $('#bakeText').textContent = state.response === 'no'
      ? '把今晚没能一起吹灭的蜡烛，换成一口甜甜的祝福。'
      : '奶油是星光味的。现在，拆开属于你的那份礼物吧。';
    $('#bakeContinue').hidden = false;
    $('#skipBake').hidden = true;
    sparkleBurst();
  }

  $('#skipBake').addEventListener('click', finishBake);
  $('#bakeContinue').addEventListener('click', () => {
    if (state.response === 'no') showEcake();
    else showGift();
  });

  function sparkleBurst() {
    const stage = $('[data-stage="bake"]');
    if (!stage) return;
    for (let i = 0; i < 20; i++) {
      const s = document.createElement('span');
      s.className = 'cake-spark-burst';
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 140;
      s.style.left = `calc(50% + ${Math.cos(angle) * distance}px)`;
      s.style.top = `calc(48% + ${Math.sin(angle) * distance * .6}px)`;
      s.style.animation = `twinkle ${1.4 + Math.random() * 1.2}s ${Math.random() * .5}s ease-in-out infinite`;
      stage.appendChild(s);
      setTimeout(() => s.remove(), 3400);
    }
  }

  /* ---------------- 礼物 ---------------- */
  function showGift() {
    state.flower = Flowers.getFlower(params.get('g')) || Flowers.pickFlower(state.seed + '|' + state.name);
    const flower = state.flower;
    $('#giftIntro').hidden = false;
    $('#giftReveal').hidden = true;
    $('#giftScene').classList.remove('is-open');
    $('#giftBox').classList.remove('is-open');
    $('.gift-stage').classList.remove('is-open');
    $('#bouquet').innerHTML = '';
    $('#flowerName').textContent = flower.name;
    $('#flowerEn').textContent = flower.en;
    $('#flowerLanguage').textContent = flower.language;
    $('#flowerWish').textContent = flower.wish.replace(/\{name\}/g, state.name);
    setStage('gift');
  }

  $('#unwrapBtn').addEventListener('click', () => {
    const box = $('#giftBox');
    if (box.classList.contains('is-open')) return;
    box.classList.add('is-open');
    $('.gift-stage').classList.add('is-open');
    $('#giftIntro').hidden = true;
    $('#giftReveal').hidden = false;
    $('#bouquet').innerHTML = Flowers.bouquetMarkup(state.flower, 'giftbq');
    setTimeout(() => $('#giftScene').classList.add('is-open'), 440);
    setTimeout(() => {
      const reveal = $('#giftReveal');
      if (reveal) reveal.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 760);
    spawnPetals(state.flower.palette);
  });

  $('#giftDone').addEventListener('click', () => showFinale('yes'));

  function spawnPetals(palette) {
    const colors = [palette.petal, palette.light, palette.dark, '#e8c78b'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 26; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      p.style.left = `${4 + Math.random() * 92}vw`;
      p.style.top = `-${6 + Math.random() * 14}vh`;
      p.style.background = colors[i % colors.length];
      p.style.opacity = String(.35 + Math.random() * .55);
      p.style.width = `${5 + Math.random() * 7}px`;
      p.style.height = `${8 + Math.random() * 8}px`;
      p.style.setProperty('--drift', `${-35 + Math.random() * 90}px`);
      p.style.setProperty('--rot', `${160 + Math.random() * 420}deg`);
      p.style.animationDuration = `${4.5 + Math.random() * 4}s`;
      p.style.animationDelay = `${Math.random() * 1.8}s`;
      frag.appendChild(p);
      setTimeout(() => p.remove(), 10500);
    }
    $('#fx').appendChild(frag);
  }

  /* ---------------- 电子蛋糕 ---------------- */
  function showEcake() {
    const wish = Flowers.pickCakeWish(state.seed + '|' + state.name).replace(/\{name\}/g, state.name);
    $('#ecakeWish').textContent = wish;
    renderCake($('#ecakeCake'), state.cake);
    setStage('ecake');
  }

  $('#ecakeDone').addEventListener('click', () => showFinale('no'));

  /* ---------------- 尾声 ---------------- */
  function showFinale(response) {
    if (response === 'no') {
      $('#finaleTitle').textContent = '见字如面。';
      $('#finaleText').textContent = '谢谢你读完这封信。这份甜，留给你。';
    } else {
      $('#finaleTitle').textContent = '二十岁见。';
      $('#finaleText').textContent = '谢谢你，愿意来参加我的二十岁。';
    }
    setStage('finale');
  }

  $('#replayBtn').addEventListener('click', () => {
    state.opened = false;
    state.response = null;
    state.labStep = 1;
    state.bakeDone = false;
    clearBakeTimers();
    envelope.classList.remove('opening');
    cover.classList.remove('opening');
    $('#giftBox').classList.remove('is-open');
    $('#giftScene').classList.remove('is-open');
    $('.gift-stage').classList.remove('is-open');
    $('#giftReveal').hidden = true;
    setLabStep(1);
    setStage('cover');
  });

  /* ---------------- 初始化 ---------------- */
  applyName(state.name, false);
  makeDust();
  refreshChoiceUI();
  setLabStep(1);
  $$('.stage').forEach(stage => stage.setAttribute('aria-hidden', stage.classList.contains('is-active') ? 'false' : 'true'));

  window.InviteApp = {
    state,
    setStage,
    applyName,
    showGift,
    showEcake,
    showFinale
  };
})();
