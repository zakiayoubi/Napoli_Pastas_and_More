/* =============================================
   NAPOLI PASTAS AND MORE — Main Script
   ============================================= */

// Initialise Lucide icons
if (typeof lucide !== 'undefined') lucide.createIcons();

(function () {
  'use strict';

  // --- Navbar scroll effect ---
  const nav = document.getElementById('nav');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile menu ---
  const hamburger   = document.getElementById('hamburger');
  const menuClose   = document.getElementById('menuClose');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  function openMenu()  { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeMenu() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }

  hamburger.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close on Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // --- Fade-in on scroll (Intersection Observer) ---
  const fadeEls = document.querySelectorAll(
    '.about__inner, .menu-card, .review-card, .visit__info, .visit__map, .badge'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.05}s, transform 0.6s ease ${i * 0.05}s`;
    observer.observe(el);
  });

  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
    </style>
  `);

  // --- Menu category tabs ---
  const menuTabs  = document.querySelectorAll('.menu-tab');
  const menuCards = document.querySelectorAll('.menu__grid .menu-card');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const cat = tab.dataset.category;
      menuCards.forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.category === cat) ? '' : 'none';
      });
    });
  });

  // --- Highlight today's hours row ---
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = days[new Date().getDay()];
  const hourRows = document.querySelectorAll('.hours-table tr');
  hourRows.forEach(row => {
    const cell = row.querySelector('td:first-child');
    if (cell && cell.textContent.trim() === today) {
      row.style.background = 'rgba(192,57,43,.07)';
      cell.style.color = '#C0392B';
      const badge = document.createElement('span');
      badge.textContent = ' · Today';
      badge.style.cssText = 'font-size:.72rem;color:#C0392B;font-weight:700;letter-spacing:.06em;';
      cell.appendChild(badge);
    }
  });

})();
