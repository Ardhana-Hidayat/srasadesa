/* =========================================================
   SRASADESA — script.js
   Vanilla JS — No frameworks, no libraries
   KAIZEN Studio Portfolio Sample
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. NAVBAR SCROLL EFFECT
   --------------------------------------------------------- */
(function initNavbarScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ---------------------------------------------------------
   2. HAMBURGER MOBILE MENU
   --------------------------------------------------------- */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu      = document.getElementById('mobile-menu');
  const closeBtn  = document.getElementById('mobile-close');
  if (!hamburger || !menu) return;

  function openMenu() {
    menu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    menu.classList.contains('open') ? closeMenu() : openMenu();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
})();


/* ---------------------------------------------------------
   3. TAB MENU
   --------------------------------------------------------- */
(function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels  = document.querySelectorAll('.menu-panel');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const target   = document.getElementById(targetId);
      if (!target) return;

      buttons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      target.classList.add('active');

      // Re-trigger fade-in animations in new panel
      target.querySelectorAll('.fade-in').forEach(el => {
        el.classList.remove('visible');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));
      });
    });
  });
})();


/* ---------------------------------------------------------
   4. SMOOTH SCROLL (dengan offset navbar)
   --------------------------------------------------------- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const navH = document.querySelector('.navbar')?.offsetHeight || 70;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ---------------------------------------------------------
   5. INTERSECTION OBSERVER — FADE IN ON SCROLL
   --------------------------------------------------------- */
(function initFadeIn() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));
})();


/* ---------------------------------------------------------
   6. LEVEL PEDAS — SPICY CARD HOVER EFFECT
   --------------------------------------------------------- */
(function initSpicyCards() {
  document.querySelectorAll('.spicy-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.classList.add('hovered');
      // Tambahkan slight rotation effect
      this.style.transform = `translateY(-6px) rotate(${(Math.random() - 0.5) * 1.5}deg)`;
    });
    card.addEventListener('mouseleave', function() {
      this.classList.remove('hovered');
      this.style.transform = '';
    });
  });
})();


/* ---------------------------------------------------------
   7. SCROLLSPY — AKTIF LINK NAVBAR
   --------------------------------------------------------- */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const navH = document.querySelector('.navbar')?.offsetHeight || 70;

  function update() {
    let current = '';
    sections.forEach(s => {
      if (s.getBoundingClientRect().top <= navH + 100) current = s.id;
    });
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === '#' + current;
      link.style.color = isActive ? 'var(--hijau-sawah)' : '';
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ---------------------------------------------------------
   8. TAHUN FOOTER OTOMATIS
   --------------------------------------------------------- */
(function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ---------------------------------------------------------
   9. SAMBEL CHIP HOVER — ripple effect kecil
   --------------------------------------------------------- */
(function initSambelChips() {
  document.querySelectorAll('.sambel-chip').forEach(chip => {
    chip.addEventListener('click', function() {
      this.style.background = 'var(--merah-pale)';
      this.style.borderColor = 'var(--merah-sambel)';
      setTimeout(() => {
        this.style.background = '';
        this.style.borderColor = '';
      }, 500);
    });
  });
})();
