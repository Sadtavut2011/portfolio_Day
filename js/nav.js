export function initNav() {
  const nav = document.querySelector('nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  // Sticky Nav on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.padding = '12px 48px';
      if (window.innerWidth <= 768) {
        nav.style.padding = '12px 24px';
      }
      nav.style.background = 'rgba(250,250,248,0.98)';
    } else {
      nav.style.padding = '20px 48px';
      if (window.innerWidth <= 768) {
        nav.style.padding = '16px 24px';
      }
      nav.style.background = 'rgba(250,250,248,0.92)';
    }
  });

  // Mobile Toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      // Simple animation for hamburger
      const spans = navToggle.querySelectorAll('span');
      if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}
