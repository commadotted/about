/* commadotted v3 — interactive static implementation, no external dependencies. */

const CONTACTS = {
  phone: { label: '+79033547258', href: 'tel:+79033547258' },
  telegram: { label: '@real4youreal4me', href: 'https://t.me/real4youreal4me' },
  whatsapp: { label: '+79033547258 (Тимур)', href: 'https://wa.me/79033547258' },
  // MAX opens the official service; the direct profile/chat URL was not supplied.
  max: { label: '+79033547258 (Тимур)', href: 'https://max.ru/' }
};

const helpButton = document.querySelector('#help-button');
const visualCaptionToggle = document.querySelector('[data-toggle-contacts]');
const contactToggleControls = [helpButton, visualCaptionToggle].filter(Boolean);
const contactPanel = document.querySelector('#contact-panel');
const panelClose = document.querySelector('#panel-close');
const menuToggle = document.querySelector('#menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Release the initial page veil on the next frames for a calm entrance sequence.
if (!reducedMotion) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.classList.remove('page-preload');
    document.documentElement.classList.add('page-entered');
  }));
} else {
  document.documentElement.classList.remove('page-preload');
}
const contactAnimationMs = reducedMotion ? 0 : 360;
let contactCloseTimer = null;

function setText(element, value) {
  if (element) element.textContent = value;
}

function syncContactToggleState(expanded) {
  contactToggleControls.forEach((control) => control.setAttribute('aria-expanded', String(expanded)));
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
  if (contactPanel.hidden) {
    if (restoreFocus) helpButton.focus({ preventScroll: true });
    return;
  }

  if (contactPanel.classList.contains('is-closing')) {
    if (restoreFocus) helpButton.focus({ preventScroll: true });
    return;
  }

  contactPanel.classList.add('is-closing');
  contactPanel.setAttribute('aria-hidden', 'true');
  document.body.classList.add('contacts-closing');
  syncContactToggleState(false);

  if (restoreFocus || contactPanel.contains(document.activeElement)) {
    helpButton.focus({ preventScroll: true });
  }

  contactCloseTimer = window.setTimeout(() => {
    contactPanel.hidden = true;
    contactPanel.classList.remove('is-closing');
    contactPanel.removeAttribute('aria-hidden');
    document.body.classList.remove('contacts-open', 'contacts-closing');
    contactCloseTimer = null;
  }, contactAnimationMs);
}

function openContacts() {
  closeMenu();
  if (contactCloseTimer !== null) {
    window.clearTimeout(contactCloseTimer);
    contactCloseTimer = null;
  }
  contactPanel.classList.remove('is-closing');
  contactPanel.removeAttribute('aria-hidden');
  contactPanel.hidden = false;
  document.body.classList.remove('contacts-closing');
  document.body.classList.add('contacts-open');
  syncContactToggleState(true);
  panelClose.focus({ preventScroll: true });
}

function toggleContacts() {
  if (contactPanel.hidden || contactPanel.classList.contains('is-closing')) openContacts();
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
visualCaptionToggle?.addEventListener('click', toggleContacts);
panelClose.addEventListener('click', () => closeContacts(true));
menuToggle.addEventListener('click', toggleMenu);
document.querySelectorAll('[data-open-contacts]').forEach((button) => button.addEventListener('click', openContacts));
primaryNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('pointerdown', (event) => {
  if (!contactPanel.hidden && !contactPanel.contains(event.target) && !contactToggleControls.some((control) => control.contains(event.target))) closeContacts();
  if (primaryNav.classList.contains('is-open') && !primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeContacts(true);
    closeMenu();
  }
});

if (!reducedMotion && 'IntersectionObserver' in window) {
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

// The header remains sticky at the top as a floating navigation bar.

// Interactive ecosystem orbit: selecting a node updates the central explanation.
const orbitNodes = [...document.querySelectorAll('[data-orbit-node]')];
const coreCard = document.querySelector('#ecosystem-core');
const coreCaption = document.querySelector('[data-core-caption]');
const coreDetail = document.querySelector('[data-core-detail]');
const orbitDetails = {
  data: {
    caption: 'DATA / INSIGHTS',
    detail: 'Данные и аналитика объединяют метрики в целостную картину и помогают принимать решения на основе фактов.'
  },
  crm: {
    caption: 'CRM / AUTOMATION',
    detail: 'CRM связывает клиентские сценарии, процессы и интеграции, чтобы коммуникация оставалась последовательной.'
  },
  media: {
    caption: 'MEDIA / CHANNELS',
    detail: 'Каналы и коммуникации сопровождают аудиторию на всём клиентском пути — от первого контакта до повторного выбора.'
  },
  cx: {
    caption: 'CX / EXPERIENCE',
    detail: 'Клиентский опыт соединяет точки контакта в понятное и непрерывное взаимодействие с брендом.'
  }
};
const defaultCoreContent = {
  caption: 'единая система развития бизнеса',
  detail: 'Выберите точку орбиты, чтобы увидеть её роль в экосистеме.'
};

function selectOrbitNode(node) {
  const key = node.dataset.orbitNode;
  const isAlreadySelected = node.getAttribute('aria-pressed') === 'true';
  orbitNodes.forEach((item) => {
    item.setAttribute('aria-pressed', 'false');
    item.classList.remove('is-active');
  });

  const content = isAlreadySelected ? defaultCoreContent : orbitDetails[key];
  if (!content) return;

  if (!isAlreadySelected) {
    node.setAttribute('aria-pressed', 'true');
    node.classList.add('is-active');
  }
  setText(coreCaption, content.caption);
  setText(coreDetail, content.detail);

  if (coreCard && !reducedMotion) {
    coreCard.classList.remove('is-changing');
    requestAnimationFrame(() => coreCard.classList.add('is-changing'));
  }
}

orbitNodes.forEach((node) => node.addEventListener('click', () => selectOrbitNode(node)));

// Pointer feedback uses one shared state class. The pressed state enters quickly;
// removing it returns to the longer resting transition defined in CSS.
const pressableSelector = '.glass-surface, .glass-chip, .service-card, .orbit-node, .help-button, .menu-toggle, .panel-close, .text-link, .contact-row';
let pressedElement = null;
function clearPressedElement() {
  if (!pressedElement) return;
  pressedElement.classList.remove('is-pressed', 'is-touched');
  pressedElement = null;
}
document.addEventListener('pointerdown', (event) => {
  const target = event.target instanceof Element ? event.target.closest(pressableSelector) : null;
  if (!target) return;
  clearPressedElement();
  pressedElement = target;
  pressedElement.classList.add('is-pressed');
  if (pressedElement.classList.contains('glass-surface')) pressedElement.classList.add('is-touched');
}, { passive: true });
document.addEventListener('pointerup', clearPressedElement, { passive: true });
document.addEventListener('pointercancel', clearPressedElement, { passive: true });
window.addEventListener('blur', clearPressedElement);

setText(document.querySelector('[data-year]'), String(new Date().getFullYear()));
applyContactSettings();


// Inline page-scroll indicator positioned where the former brand period lived.
const pageProgressElements = [...document.querySelectorAll('[data-page-progress]')];
let pageProgressFrame = 0;
function updatePageProgress() {
  if (pageProgressFrame) return;
  pageProgressFrame = window.requestAnimationFrame(() => {
    pageProgressFrame = 0;
    const scroller = document.scrollingElement || document.documentElement;
    const maxScroll = Math.max(0, scroller.scrollHeight - window.innerHeight);
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / maxScroll)) : 0;
    document.documentElement.style.setProperty('--page-scroll-progress', progress.toFixed(4));
    pageProgressElements.forEach((element) => {
      if (element.getAttribute('role') === 'progressbar') {
        element.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
      }
    });
  });
}
window.addEventListener('scroll', updatePageProgress, { passive: true });
window.addEventListener('resize', updatePageProgress, { passive: true });
window.addEventListener('orientationchange', updatePageProgress, { passive: true });
updatePageProgress();
