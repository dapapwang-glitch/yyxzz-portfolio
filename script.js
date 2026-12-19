const links = [...document.querySelectorAll('.nav a[href^="#"]')];
const sections = links
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
const topbar = document.querySelector('.topbar');

function setActive(targetId) {
  links.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${targetId}`);
  });
}

function updateActiveNav() {
  const headerOffset = (topbar?.offsetHeight || 0) + 32;
  const position = window.scrollY + headerOffset;
  let current = null;

  for (const section of sections) {
    if (section.offsetTop <= position) current = section;
    else break;
  }

  if (current) setActive(current.id);
  else links.forEach((link) => link.classList.remove('active'));
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateActiveNav();
    ticking = false;
  });
}, { passive: true });

links.forEach((link) => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href').slice(1);
    setActive(targetId);
  });
});

window.addEventListener('hashchange', updateActiveNav);
window.addEventListener('load', updateActiveNav);
updateActiveNav();

const targets = document.querySelectorAll(
  '.section-header,.brief-grid,.process-block,.evidence-layout,.insight,.correction-heading,.correction-story,.correction-data,.minor-header,.decision-grid article,.boundary,.growth-media,.growth-copy,.profile-grid,.download-list'
);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  targets.forEach((target) => target.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach((target) => revealObserver.observe(target));
}
