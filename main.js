/* ============================================================
   GRANDE FC — MAIN.JS
   レンダリング・インタラクション
   ============================================================ */

'use strict';

/* ── Header scroll ──────────────────────────────────────────── */
(function () {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

/* ── Hamburger ──────────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobileNav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ── Smooth scroll ──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 68,
      behavior: 'smooth'
    });
  });
});

/* ── Scroll Reveal ──────────────────────────────────────────── */
(function () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  const observe = () =>
    document.querySelectorAll('.scroll-reveal').forEach(el => io.observe(el));
  requestAnimationFrame(observe);

  // re-observe after dynamic renders
  window.addEventListener('grande:rendered', observe);
})();

/* ── News Ticker ────────────────────────────────────────────── */
(function () {
  const track = document.getElementById('tickerTrack');
  if (!track) return;

  // duplicate items for seamless loop
  const items = [...NEWS_DATA, ...NEWS_DATA];
  items.forEach(item => {
    const span = document.createElement('span');
    span.className = 'ticker-item';
    span.innerHTML = `<span class="ticker-date">${item.date}</span>${item.title}`;
    track.appendChild(span);
  });
})();

/* ── Activities ─────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('activityGrid');
  if (!grid) return;

  ACTIVITY_DATA.forEach((item, i) => {
    const delay = i < 4 ? `delay-${i + 1}` : '';
    const card = document.createElement('div');
    card.className = `activity-card scroll-reveal ${delay}`;
    card.innerHTML = `
      <div class="activity-card-img">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="activity-card-body">
        <span class="activity-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    grid.appendChild(card);
  });

  window.dispatchEvent(new Event('grande:rendered'));
})();

/* ── Exchange Project ───────────────────────────────────────── */
(function () {
  const wrap = document.getElementById('exchangeCards');
  if (!wrap) return;

  EXCHANGE_DATA.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = `exchange-card scroll-reveal delay-${i + 1}`;
    card.innerHTML = `
      <div class="exchange-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    `;
    wrap.appendChild(card);
  });

  window.dispatchEvent(new Event('grande:rendered'));
})();

/* ── Categories ─────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;

  CATEGORY_DATA.forEach((cat, i) => {
    const tagsHtml = cat.tags.map(t => `<span class="ctag">${t}</span>`).join('');
    const card = document.createElement('div');
    card.className = `category-card scroll-reveal delay-${i + 1}`;
    card.innerHTML = `
      <div class="category-card-img">
        <img src="${cat.img}" alt="${cat.title}" loading="lazy" />
        <span class="category-badge">${cat.badge}</span>
      </div>
      <div class="category-card-body">
        <h3>${cat.title}</h3>
        <p class="category-age">${cat.age}</p>
        <p>${cat.desc}</p>
        <div class="category-tags">${tagsHtml}</div>
      </div>
    `;
    grid.appendChild(card);
  });

  window.dispatchEvent(new Event('grande:rendered'));
})();

/* ── Voices ─────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('voicesGrid');
  if (!grid) return;

  VOICE_DATA.forEach((v, i) => {
    const stars = '★'.repeat(5);
    const card = document.createElement('div');
    card.className = `voice-card scroll-reveal delay-${(i % 3) + 1}`;
    card.innerHTML = `
      <div class="voice-stars">${stars}</div>
      <p class="voice-text">「${v.text}」</p>
      <div class="voice-author">
        <div class="voice-avatar">${v.emoji}</div>
        <div>
          <div class="voice-name">${v.name}</div>
          <div class="voice-role">${v.role}</div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  window.dispatchEvent(new Event('grande:rendered'));
})();

/* ── Recruit ────────────────────────────────────────────────── */
(function () {
  const body = document.getElementById('recruitBody');
  if (!body) return;

  const d = RECRUIT_DATA;
  const rowsHtml = d.info.map(row => `
    <div class="recruit-info-row">
      <span class="recruit-info-label">${row.label}</span>
      <span class="recruit-info-val">${row.val}</span>
    </div>
  `).join('');

  body.innerHTML = `
    <span class="recruit-label">PLAYER RECRUIT</span>
    <h2 class="recruit-heading">${d.heading}</h2>
    <p class="recruit-message">${d.message}</p>
    <div class="recruit-info">${rowsHtml}</div>
    <p class="recruit-note">${d.note}</p>
    <div style="display:flex;gap:14px;flex-wrap:wrap;">
      <a href="#trial" class="btn-primary">体験練習を申し込む →</a>
      <a href="#footer" class="btn-outline-brand">お問い合わせ</a>
    </div>
  `;

  window.dispatchEvent(new Event('grande:rendered'));
})();

/* ── Partner ────────────────────────────────────────────────── */
(function () {
  const grid = document.getElementById('partnerGrid');
  if (!grid) return;

  PARTNER_DATA.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = `partner-card scroll-reveal delay-${(i % 4) + 1}`;
    card.innerHTML = `
      <div class="partner-icon">${p.icon}</div>
      <div class="partner-name">${p.name}</div>
      <div class="partner-cat">${p.cat}</div>
    `;
    grid.appendChild(card);
  });

  window.dispatchEvent(new Event('grande:rendered'));
})();
