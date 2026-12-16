// LOYARTIS site interactions: nav theme, scroll reveals, service accordion, stat counters.
(function () {
  const nav = document.getElementById('nav');
  const darkSections = [...document.querySelectorAll('[data-theme="dark"]')];

  function updateNav() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 20);
    const probe = nav.offsetHeight / 2;
    const overDark = darkSections.some((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= probe && r.bottom >= probe;
    });
    nav.classList.toggle('on-dark', overDark);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);
  updateNav();

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Services accordion
  document.querySelectorAll('.service-head').forEach((btn, i) => {
    const item = btn.closest('.service');
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('open');
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    if (i === 0) btn.click();
  });

  // Count-up for stats
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('[data-count]');
  if (!reduce && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target; co.unobserve(el);
        const end = +el.dataset.count, suffix = el.dataset.suffix || '';
        const t0 = performance.now(), dur = 1400;
        (function tick(t) {
          const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
          el.textContent = v + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
