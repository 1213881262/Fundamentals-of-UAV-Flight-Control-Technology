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


  /* ---------- Header dropdown menus ---------- */
  const menuWraps = Array.from(document.querySelectorAll('.nav-item.has-menu'));
  if (menuWraps.length) {
    const hoverable = () => window.matchMedia('(hover: hover)').matches && window.innerWidth > 960;
    const entries = [];
    menuWraps.forEach((wrap) => {
      const btn = wrap.querySelector('.nav-menu-btn');
      const menu = wrap.querySelector('.nav-menu');
      if (!btn || !menu) return;
      const entry = {
        wrap,
        btn,
        menu,
        hoverTimer: 0,
        setOpen(open) {
          btn.setAttribute('aria-expanded', String(open));
          menu.hidden = !open;
          if (open) {
            entries.forEach((other) => {
              if (other !== entry && !other.menu.hidden) other.setOpen(false);
            });
          }
        },
      };
      entries.push(entry);
    });
    entries.forEach((entry) => {
      const { wrap, btn, menu } = entry;
      btn.addEventListener('click', () => entry.setOpen(menu.hidden));
      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          entry.setOpen(true);
          const first = menu.querySelector('a');
          if (first) first.focus();
        }
      });
      wrap.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !menu.hidden) {
          event.preventDefault();
          entry.setOpen(false);
          btn.focus();
        }
      });
      wrap.addEventListener('focusout', (event) => {
        if (event.relatedTarget && !wrap.contains(event.relatedTarget)) entry.setOpen(false);
      });
      wrap.addEventListener('mouseenter', () => {
        if (!hoverable()) return;
        window.clearTimeout(entry.hoverTimer);
        entry.setOpen(true);
      });
      wrap.addEventListener('mouseleave', () => {
        if (!hoverable()) return;
        entry.hoverTimer = window.setTimeout(() => {
          if (!wrap.contains(document.activeElement)) entry.setOpen(false);
        }, 160);
      });
    });
    document.addEventListener('click', (event) => {
      entries.forEach((entry) => {
        if (!entry.wrap.contains(event.target)) entry.setOpen(false);
      });
    });
  }

  /* ---------- Deep-link highlight ---------- */
  const flash = (el) => {
    if (el.matches && el.matches('.content-section')) {
      el = el.querySelector('h1') || el;
    }
    let node = el;
    while (node && node !== body) {
      if (node.classList && node.classList.contains('reveal')) node.classList.add('in');
      node = node.parentElement;
    }
    el.classList.add('search-hit');
    window.setTimeout(() => el.classList.remove('search-hit'), 2600);
  };
  const highlightHash = () => {
    const raw = location.hash.replace(/^#/, '');
    if (!raw) return;
    let el = null;
    try { el = document.getElementById(decodeURIComponent(raw)); } catch (error) { el = null; }
    if (el && el.closest('#main')) flash(el);
  };
  window.addEventListener('hashchange', highlightHash);
  if (location.hash) window.addEventListener('load', highlightHash);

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
  const sideLinks = Array.from(document.querySelectorAll('.side-link[href^="#"]'));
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
