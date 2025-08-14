// SARGUN — Portfolio JS
// - Mobile menu toggle
// - Scroll reveal via IntersectionObserver
// - Skill bar animations
// - Active nav highlight
// - Footer year
// - Love letter hearts and a11y helpers

(function () {
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

 // Mobile menu
const toggleBtn = $('.menu-toggle');
const links = $('#nav-links');
if (toggleBtn && links) {
  // Toggle menu on button click
  toggleBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(open));
  });

  // ADDED: Close menu when a link is clicked
  links.addEventListener('click', () => {
    if (links.classList.contains('open')) {
      links.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}
  // Footer year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll reveal
  const revealEls = $$('.reveal');
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 }) : null;
  if (io) revealEls.forEach(el => io.observe(el));
  else revealEls.forEach(el => el.classList.add('show'));

  // Skill bars
  const bars = $$('.fill');
  const animateBars = () => {
    bars.forEach(bar => {
      const p = parseInt(bar.getAttribute('data-progress') || '0', 10);
      requestAnimationFrame(() => { bar.style.width = Math.max(0, Math.min(100, p)) + '%'; });
    });
  };
  // Trigger once when skills section is visible
  const skillsSec = $('#skills');
  if (io && skillsSec) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { animateBars(); obs.disconnect(); }
    }, { threshold: 0.2 });
    obs.observe(skillsSec);
  } else {
    animateBars();
  }

  // Active nav link highlight on scroll
  const sections = ['home','about','skills','work','achievements','journey','contact'].map(id => $('#'+id)).filter(Boolean);
  const navLinks = $$('#nav-links a[href^="#"]');
  const setActive = () => {
    let idx = 0, fromTop = window.scrollY + 120;
    sections.forEach((sec, i) => {
      const top = sec.offsetTop;
      if (fromTop >= top) idx = i;
    });
    navLinks.forEach(a => a.classList.remove('active'));
    const id = sections[idx] && sections[idx].id;
    const match = navLinks.find(a => a.getAttribute('href') === '#'+id);
    if (match) match.classList.add('active');
  };
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
  setActive();

  // Love letter overlay behavior
  const loveToggle = $('#love-toggle');
  const loveOverlay = $('#love-overlay');
  const heartsWrap = $('.hearts');
  const loveBtn = document.querySelector('label[for="love-toggle"]');

  const toggleOverlayA11y = () => {
    const open = loveToggle.checked;
    loveOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    loveBtn.setAttribute('aria-expanded', String(open));
    if (open) spawnHearts();
  };

  const spawnHearts = () => {
    if (!heartsWrap) return;
    // Create a burst of hearts
    for (let i = 0; i < 18; i++) {
      const span = document.createElement('span');
      span.className = 'heart';
      span.textContent = '♥';
      span.style.left = Math.random() * 90 + 5 + '%';
      span.style.bottom = (Math.random() * 20) + 'px';
      span.style.animationDelay = (Math.random() * 1.2) + 's';
      heartsWrap.appendChild(span);
      setTimeout(() => span.remove(), 3600);
    }
  };

  if (loveToggle) {
    loveToggle.addEventListener('change', toggleOverlayA11y);
    // Close with ESC
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && loveToggle.checked) {
        loveToggle.checked = false;
        toggleOverlayA11y();
      }
    });
  }

  // If reduced motion, avoid spawning hearts repeatedly
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mq.matches && heartsWrap) heartsWrap.remove();
})();