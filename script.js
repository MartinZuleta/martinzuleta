/* Add confirmed destinations here; empty values keep links inactive. */
const SITE_LINKS = {
  businesses: { martextiles: 'https://martextiles.com', telas: 'https://martinzuleta.github.io/martinzuleta/telas/', crisol: 'https://martinzuleta.github.io/martinzuleta/crisol/' },
  contact: { whatsapp: 'https://wa.me/573015476628', instagram: '', linkedin: '' }
};

const isWebUrl = value => typeof value === 'string' && value.startsWith('https://');
document.querySelectorAll('[data-business]').forEach(link => {
  const url = SITE_LINKS.businesses[link.dataset.business];
  if (isWebUrl(url)) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
    link.classList.remove('is-unconfigured');
  } else {
    link.classList.add('is-unconfigured');
    link.addEventListener('click', event => event.preventDefault());
  }
});

const contacts = {
  whatsapp: document.querySelector('[data-contact="whatsapp"]'),
  instagram: document.querySelector('[data-contact="instagram"]'),
  linkedin: document.querySelector('[data-contact="linkedin"]')
};
let hasContact = false;
Object.entries(contacts).forEach(([name, link]) => {
  const url = SITE_LINKS.contact[name];
  if (!link || !isWebUrl(url)) return;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.hidden = false;
  hasContact = true;
});
if (hasContact) document.querySelector('#contact-note')?.setAttribute('hidden', '');
document.querySelector('#year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Abrir navegación' : 'Cerrar navegación');
  siteNav?.classList.toggle('is-open', !expanded);
  document.body.classList.toggle('menu-open', !expanded);
});
siteNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Abrir navegación');
  siteNav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}));

document.querySelectorAll('img').forEach(image => image.addEventListener('error', () => {
  image.classList.add('image-unavailable');
  image.removeAttribute('src');
}, { once: true }));

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.section-kicker, .intro-grid, .journey-strip, .business-heading, .business-card, .vision-content, .contact-grid').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}
