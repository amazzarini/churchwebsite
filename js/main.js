/* ============================================================
   The Log Church — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Nav scroll behaviour ── */
  const nav = document.querySelector('.nav');
  const heroEl = document.querySelector('.hero');

  function updateNav() {
    if (!nav) return;
    const threshold = heroEl ? heroEl.offsetHeight * 0.15 : 80;
    nav.classList.toggle('scrolled', window.scrollY > threshold);
  }
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  /* For non-hero pages, always show scrolled state */
  if (!heroEl && nav) nav.classList.add('scrolled');

  /* ── Mobile menu ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('revealed'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  }

  /* ── Accordion ── */
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const isOpen = body.classList.contains('open');

      // Close all in same container
      const parent = btn.closest('.accordion-group') || document;
      parent.querySelectorAll('.accordion-body.open').forEach(b => {
        b.classList.remove('open');
        b.previousElementSibling.classList.remove('active');
      });

      if (!isOpen) {
        body.classList.add('open');
        btn.classList.add('active');
      }
    });
  });

  /* ── Progress bar animation ── */
  const progressBars = document.querySelectorAll('.progress-bar[data-width]');
  if (progressBars.length) {
    const pbObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
          pbObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    progressBars.forEach(bar => {
      bar.style.width = '0%';
      pbObserver.observe(bar);
    });
  }

  /* ── Active nav link ── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── Smooth counter ── */
  function animateCount(el, end, duration = 2000) {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { start = end; clearInterval(timer); }
      el.textContent = Math.floor(start).toLocaleString();
    }, 16);
  }

  const countEls = document.querySelectorAll('[data-count]');
  if (countEls.length) {
    const cObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target, parseInt(entry.target.dataset.count));
          cObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    countEls.forEach(el => cObserver.observe(el));
  }

  /* ── Connect form submit ── */
  const connectForm = document.getElementById('connect-form');
  if (connectForm) {
    connectForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = connectForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sent! We\'ll be in touch soon.';
      btn.disabled = true;
      btn.style.background = '#28a745';
    });
  }

});
