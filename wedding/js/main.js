(() => {
  const C = window.WEDDING, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('[data-date]').forEach(e => e.textContent = C.dateText);

  // Replace any image that fails to load
  $$('img[data-fallback]').forEach(img => {
    const swap = () => { img.onerror = null; if (img.closest('.bg')) img.remove(); else img.src = 'assets/images/fallback.svg'; };
    img.onerror = swap;
    if (img.complete && !img.naturalWidth && img.loading !== 'lazy') swap();
  });

  // Countdown (never negative)
  const target = new Date(C.start).getTime();
  let tick;
  const count = () => {
    const left = Math.floor((target - Date.now()) / 1000);
    if (!(left > 0)) { $('#timer').hidden = true; $('#past').hidden = false; clearInterval(tick); return; }
    const v = { Days: left / 86400, Hours: left / 3600 % 24, Minutes: left / 60 % 60, Seconds: left % 60 };
    for (const k in v) $(`[data-u="${k}"]`).textContent = String(Math.floor(v[k])).padStart(2, '0');
  };
  tick = setInterval(count, 1000); count();

  // Toast
  let hide;
  const toast = msg => {
    $('#toast').textContent = msg; $('#toast').classList.add('show');
    clearTimeout(hide); hide = setTimeout(() => $('#toast').classList.remove('show'), 3200);
  };

  // Music: starts only on a tap
  const song = $('#song'), btn = $('#music');
  const state = on => { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); };
  btn.onclick = async () => {
    if (!song.paused) return song.pause();
    if (!song.getAttribute('src') || song.error) song.src = C.music;
    song.volume = C.volume;
    try { await song.play(); } catch { state(false); toast('Music will be added soon.'); }
  };
  song.onplay = () => state(true);
  song.onpause = () => state(false);

  // Reception map
  if (C.receptionMap) $('#reception-note').hidden = true;
  $('#reception-map').onclick = () => C.receptionMap
    ? window.open(C.receptionMap, '_blank', 'noopener')
    : toast('Demo placeholder: the reception map will be added soon.');

  // Gallery viewer
  const box = $('#lightbox');
  $$('.shot').forEach(s => s.onclick = () => {
    const i = s.querySelector('img'), big = box.querySelector('img');
    big.src = i.currentSrc || i.src; big.alt = i.alt; box.showModal();
  });
  box.onclick = e => { if (e.target === box) box.close(); };

  // Scroll reveal and active navigation
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    $$('.reveal').forEach(e => io.observe(e));
    const nav = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section').forEach(s => nav.observe(s));
  } else $$('.reveal').forEach(e => e.classList.add('in'));

  if (calm) return;

  // Petals and golden particles (few, CSS-animated)
  const n = innerWidth < 600 ? 14 : 28;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    if (i % 2) p.className = 'spark';
    p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${11 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
    $('#petals').append(p);
  }

  // Gentle parallax
  const layers = $$('[data-parallax]');
  let waiting = false;
  addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      layers.forEach(l => {
        const r = l.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight)
          l.style.transform = `translate3d(0,${Math.max(-55, Math.min(55, -r.top * 0.08))}px,0)`;
      });
      waiting = false;
    });
  }, { passive: true });
})();
