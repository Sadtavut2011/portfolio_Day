import { initNav } from './nav.js';
import { initPortfolio } from './portfolio.js';
import { initProjectDetail } from './project-detail.js';
import { initI18n } from './i18n.js';

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initNav();
  initPortfolio();
  initProjectDetail();

  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('active');
        // Unobserve after showing
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  // Select elements to reveal
  document.querySelectorAll('.project-card, .about-grid, .contact-grid, .section-title, .section-label, .about-photo-wrap').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});
