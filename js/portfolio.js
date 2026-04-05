export function initPortfolio() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active from all tabs
      tabBtns.forEach(b => b.classList.remove('active'));
      // Add active to current
      this.classList.add('active');

      const filter = this.textContent.toLowerCase();

      projectCards.forEach(card => {
        const category = card.querySelector('.project-category').textContent.toLowerCase();
        const badge = card.querySelector('.project-badge') ? card.querySelector('.project-badge').textContent.toLowerCase() : '';

        if (filter === 'all works') {
          card.style.display = 'block';
        } else if (category.includes(filter) || badge.includes(filter)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
