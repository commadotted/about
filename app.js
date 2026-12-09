/* commadotted v2 — cleaned static implementation, no external dependencies. */

// Update these four entries with the company's real details before publishing.
const CONTACTS = {
  phone: { label: 'Укажите номер телефона', href: '' },
  telegram: { label: '@your_username', href: '' },
  whatsapp: { label: 'Укажите номер', href: '' },
  max: { label: 'Укажите аккаунт', href: '' }
};

const helpButton = document.querySelector('#help-button');
const contactPanel = document.querySelector('#contact-panel');
const panelClose = document.querySelector('#panel-close');
const menuToggle = document.querySelector('#menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

function setText(element, value) {
  if (element) element.textContent = value;
}

function applyContactSettings() {
  for (const [name, contact] of Object.entries(CONTACTS)) {
    const link = document.querySelector(`[data-contact="${name}"]`);
    setText(document.querySelector(`[data-contact-label="${name}"]`), contact.label);
    if (!link) continue;

    if (contact.href.trim()) {
      link.href = contact.href.trim();
      link.removeAttribute('aria-disabled');
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
    }
  }
}

function closeMenu() {
  primaryNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
}

function closeContacts(restoreFocus = false) {
  contactPanel.hidden = true;
  document.body.classList.remove('contacts-open');
  helpButton.setAttribute('aria-expanded', 'false');
  if (restoreFocus) helpButton.focus({ preventScroll: true });
}

function openContacts() {
  closeMenu();
  contactPanel.hidden = false;
  document.body.classList.add('contacts-open');
  helpButton.setAttribute('aria-expanded', 'true');
  panelClose.focus({ preventScroll: true });
}

function toggleContacts() {
  if (contactPanel.hidden) openContacts();
  else closeContacts();
}

function toggleMenu() {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) closeMenu();
  else {
    primaryNav.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Закрыть меню');
    closeContacts();
  }
}

helpButton.addEventListener('click', toggleContacts);
panelClose.addEventListener('click', () => closeContacts(true));
menuToggle.addEventListener('click', toggleMenu);
document.querySelectorAll('[data-open-contacts]').forEach((button) => button.addEventListener('click', openContacts));
primaryNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('pointerdown', (event) => {
  if (!contactPanel.hidden && !contactPanel.contains(event.target) && !helpButton.contains(event.target)) closeContacts();
  if (primaryNav.classList.contains('is-open') && !primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeContacts(true);
    closeMenu();
  }
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}

// The header remains fixed at the top as a floating navigation bar.

// Interactive sheen is enabled only for mouse/trackpad devices.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.glass-surface').forEach((surface) => {
    surface.addEventListener('pointermove', (event) => {
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty('--glass-x', `${event.clientX - bounds.left}px`);
      surface.style.setProperty('--glass-y', `${event.clientY - bounds.top}px`);
    }, { passive: true });
    surface.addEventListener('pointerleave', () => {
      surface.style.removeProperty('--glass-x');
      surface.style.removeProperty('--glass-y');
    }, { passive: true });
  });
}

setText(document.querySelector('[data-year]'), String(new Date().getFullYear()));
applyContactSettings();
