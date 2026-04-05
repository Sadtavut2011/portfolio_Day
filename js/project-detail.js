import { projects } from '../data/projects.js';

export function openProject(id) {
  const p = projects[id];
  if (!p) return;

  const overlay = document.getElementById('project-detail');
  const catEl = document.getElementById('detail-cat');
  const titleEl = document.getElementById('detail-title');
  const bgEl = document.getElementById('detail-hero-bg');
  const locEl = document.getElementById('dmeta-loc');
  const typeEl = document.getElementById('dmeta-type');
  const yearEl = document.getElementById('dmeta-year');
  const scaleEl = document.getElementById('dmeta-scale');
  const conceptEl = document.getElementById('detail-concept');

  if (catEl) catEl.innerHTML = p.cat;
  if (titleEl) titleEl.innerHTML = p.title;
  if (bgEl) bgEl.style.background = p.bg;
  if (locEl) locEl.textContent = p.loc;
  if (typeEl) typeEl.textContent = p.type;
  if (yearEl) yearEl.textContent = p.year;
  if (scaleEl) scaleEl.textContent = p.scale;
  if (conceptEl) conceptEl.textContent = p.concept;

  overlay.classList.add('active');
  overlay.scrollTo(0, 0);
  document.body.style.overflow = 'hidden'; // Lock Body Scroll
}

export function closeProject() {
  const overlay = document.getElementById('project-detail');
  overlay.classList.remove('active');
  document.body.style.overflow = ''; // Unlock Scroll
}

export function initProjectDetail() {
  // Attach global functions to window for onclick handlers in HTML
  window.openProject = openProject;
  window.closeProject = closeProject;
}
