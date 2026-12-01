(() => {
  'use strict';

  const body = document.body;
  body.classList.add('reveal-ready');

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (navToggle && mobileNav) {
    const setOpen = (open) => {
      navToggle.setAttribute('aria-expanded', String(open));
      mobileNav.hidden = !open;
    };
    navToggle.addEventListener('click', () => {
      setOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  /* ---------- Scroll progress ---------- */
  const scrollBar = document.getElementById('scrollBar');
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (scrollBar) scrollBar.style.width = (ratio * 100).toFixed(2) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Sidebar scrollspy ---------- */
  const sideLinks = Array.from(document.querySelectorAll('.side-link'));
  if (sideLinks.length && 'IntersectionObserver' in window) {
    const targets = sideLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        sideLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    targets.forEach((target) => spy.observe(target));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    revealEls.forEach((el) => io.observe(el));
    window.setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('in'));
    }, 4200);
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Pre-flight checklist ---------- */
  const checklist = document.getElementById('preflight');
  if (checklist) {
    const boxes = Array.from(checklist.querySelectorAll('input[type="checkbox"]'));
    const status = document.getElementById('checkStatus');
    const bar = document.getElementById('checkBar');
    const progress = document.getElementById('checkProgressBar');
    const reset = document.getElementById('checkReset');
    const storageKey = 'flightcore-preflight-v1';

    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    } catch (error) {
      saved = null;
    }

    const update = () => {
      const done = boxes.filter((box) => box.checked).length;
      const total = boxes.length;
      const pct = total ? (done / total) * 100 : 0;
      if (status) {
        status.textContent = done === total
          ? `${done} / ${total} · 检查通过，可解锁`
          : `${done} / ${total} · 未完成`;
      }
      if (bar) bar.style.width = pct + '%';
      if (progress) progress.setAttribute('aria-valuenow', String(done));
      checklist.classList.toggle('is-complete', done === total);
    };

    const persist = () => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(boxes.map((box) => box.checked)));
      } catch (error) { /* local preference is optional */ }
    };

    boxes.forEach((box, index) => {
      if (Array.isArray(saved) && saved[index] === true) box.checked = true;
      box.addEventListener('change', () => {
        update();
        persist();
      });
    });

    if (reset) {
      reset.addEventListener('click', () => {
        boxes.forEach((box) => { box.checked = false; });
        update();
        persist();
      });
    }

    update();
  }
})();
