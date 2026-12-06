/* 邀请函工坊 · 生成专属链接（仅本地） */
(function () {
  'use strict';
  const Flowers = window.InviteFlowers;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));

  const namesEl = $('#names');
  const generateBtn = $('#generate');
  const results = $('#results');
  const resultList = $('#resultList');
  const nameCount = $('#nameCount');
  const resultCount = $('#resultCount');
  const toast = $('#toast');
  let invites = [];

  function cleanName(v) {
    const text = String(v || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
    return Array.from(text).slice(0, 16).join('');
  }

  function parseNames() {
    const seen = new Set();
    return namesEl.value
      .split(/[\n,，、;；]+/)
      .map(cleanName)
      .filter(name => {
        if (!name) return false;
        const key = name.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }

  function updateCount() {
    const count = parseNames().length;
    nameCount.textContent = `${count} 人`;
  }

  namesEl.addEventListener('input', updateCount);

  function randomToken() {
    const bytes = new Uint8Array(6);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, b => b.toString(36).padStart(2, '0')).join('').slice(0, 8);
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function giftSequence(count) {
    const out = [];
    let pool = shuffle(Flowers.FLOWERS);
    for (let i = 0; i < count; i++) {
      if (!pool.length) pool = shuffle(Flowers.FLOWERS);
      out.push(pool.pop());
    }
    return out;
  }

  function baseIndexUrl() {
    return new URL('index.html', location.href);
  }

  function buildInvite(name, flower, seed) {
    const url = baseIndexUrl();
    url.searchParams.set('to', name);
    url.searchParams.set('g', flower.id);
    url.searchParams.set('s', seed);
    return { name, flower, seed, url: url.href };
  }

  function generate() {
    const names = parseNames();
    if (!names.length) {
      showToast('先写下一个名字吧');
      namesEl.focus();
      return;
    }
    const gifts = giftSequence(names.length);
    invites = names.map((name, i) => buildInvite(name, gifts[i], randomToken()));
    renderResults();
    results.hidden = false;
    requestAnimationFrame(() => {
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function renderResults() {
    resultCount.textContent = String(invites.length);
    $('#resultSummary').textContent = location.protocol === 'file:'
      ? '当前是本地预览，链接只能在电脑打开；部署后会变成可分享链接。'
      : '点击复制，把专属链接发给对应的人。';
    resultList.innerHTML = invites.map((inv, i) => `
      <article class="invite-row" style="animation-delay:${i * 0.04}s">
        <div class="who">
          <span class="who-index">${String(i + 1).padStart(2, '0')}</span>
          <div class="who-copy">
            <strong>${escapeHtml(inv.name)}</strong>
            <small><i class="gift-dot" style="background:${inv.flower.palette.petal};color:${inv.flower.palette.petal}"></i>${escapeHtml(inv.flower.name)} · ${escapeHtml(inv.flower.en)}</small>
          </div>
        </div>
        <div class="link-box">
          <input readonly value="${escapeHtml(inv.url)}" aria-label="${escapeHtml(inv.name)}的邀请函链接">
          <button type="button" data-copy="${i}">复制</button>
        </div>
        <a class="preview-link" href="${escapeHtml(inv.url)}" target="_blank" rel="noopener">预览 ↗</a>
      </article>
    `).join('');

    $$('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const index = Number(btn.dataset.copy);
        const ok = await copyText(invites[index].url);
        btn.textContent = ok ? '已复制' : '请长按';
        showToast(ok ? `已复制 ${invites[index].name} 的邀请函` : '复制失败，请长按链接复制');
        setTimeout(() => { btn.textContent = '复制'; }, 1800);
      });
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* fall through */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  generateBtn.addEventListener('click', generate);

  $('#copyAll').addEventListener('click', async () => {
    if (!invites.length) return;
    const text = invites.map(inv => `${inv.name}\n${inv.url}`).join('\n\n');
    const ok = await copyText(text);
    showToast(ok ? `已复制 ${invites.length} 份邀请函链接` : '复制失败，请逐条复制');
  });

  namesEl.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') generate();
  });

  updateCount();
  if (location.protocol === 'file:') {
    const note = document.createElement('p');
    note.className = 'privacy';
    note.textContent = '提示：本地文件链接不能直接发微信，请先部署到网站或使用本地服务器预览。';
    $('.panel').appendChild(note);
  }
})();
