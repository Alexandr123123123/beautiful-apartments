'use strict';

/* ==========================================================================
   SETTINGS: edit contacts, links and script texts here
   ========================================================================== */

/* Contact details. Used everywhere on the site through data-site="..."
   attributes (index.html, impressum.html, privacy.html) and in the
   structured data for search engines. */
const SITE = {
  name: '[COMPANY NAME]',
  phone: '+420 123 456 789',
  email: 'hello@example.com',
  address: {
    street: 'Vinohradská 12',
    postalCode: '120 00',
    city: 'Praha 2',
    country: { en: 'Czech Republic', cs: 'Česká republika' },
    countryCode: 'CZ',
  },

  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  linkedin: 'https://www.linkedin.com/',

  // TODO: add the URL that receives the form, for example
  // 'https://formspree.io/f/your-form-id' or your own script.
  // While this is empty, the form is in demo mode and sends nothing.
  formEndpoint: '',
};

/* Texts that appear through JavaScript, one block per language.
   The page language comes from <html lang="...">. */
const TEXTS = {};

TEXTS.en = {
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  form: {
    required: {
      name: 'Please enter your name.',
      phone: 'Please enter your phone number.',
      email: 'Please enter your email address.',
      privacy_consent: 'Please agree to the Privacy Policy so we can process your request.',
    },
    phone: 'Please enter a valid phone number, for example +420 123 456 789.',
    email: 'Please enter a valid email address, for example name@example.com.',
    area: 'Please enter a whole number between 1 and 10,000.',
    photosType: 'Please attach image files only.',
    photosLimit: 'Please attach no more than 5 images, 10 MB in total.',
    sending: 'Sending…',
    success: 'Thank you! We have received your request and will contact you within two working days.',
    failed: () => `Your request could not be sent. Please try again or write to ${SITE.email}.`,
    demo: 'Demo mode: the form is filled in correctly, but nothing was sent. Set formEndpoint in js/main.js to receive requests.',
  },
  cookies: {
    title: 'Cookies on this website',
    text: 'We would like to use analytics to improve this website. It loads only if you agree.',
    privacy: 'Privacy Policy',
    accept: 'Accept',
    decline: 'Decline',
    settings: 'Settings',
    save: 'Save choice',
    necessary: 'Necessary',
    necessaryText: 'Remembers your cookie choice. Always on.',
    analytics: 'Analytics',
    analyticsText: 'Helps us understand how visitors use the website.',
  },
};

TEXTS.cs = {
  openMenu: 'Otevřít menu',
  closeMenu: 'Zavřít menu',
  form: {
    required: {
      name: 'Zadejte prosím své jméno.',
      phone: 'Zadejte prosím své telefonní číslo.',
      email: 'Zadejte prosím svůj e-mail.',
      privacy_consent: 'Pro odeslání poptávky je potřeba souhlas se zpracováním osobních údajů.',
    },
    phone: 'Zadejte prosím platné telefonní číslo, například +420 123 456 789.',
    email: 'Zadejte prosím platný e-mail, například jmeno@example.com.',
    area: 'Zadejte prosím celé číslo od 1 do 10 000.',
    photosType: 'Přiložte prosím pouze obrázky.',
    photosLimit: 'Přiložte prosím nejvýše 5 obrázků o celkové velikosti do 10 MB.',
    sending: 'Odesílám…',
    success: 'Děkujeme! Vaši poptávku jsme přijali a do dvou pracovních dnů se vám ozveme.',
    failed: () => `Poptávku se nepodařilo odeslat. Zkuste to prosím znovu nebo napište na ${SITE.email}.`,
    demo: 'Ukázkový režim: formulář je vyplněný správně, ale nic se neodeslalo. Pro příjem poptávek nastavte formEndpoint v souboru js/main.js.',
  },
  cookies: {
    title: 'Cookies na tomto webu',
    text: 'Rádi bychom používali analytiku, abychom mohli web zlepšovat. Spustí se jen s vaším souhlasem.',
    privacy: 'Ochrana osobních údajů',
    accept: 'Přijmout',
    decline: 'Odmítnout',
    settings: 'Nastavení',
    save: 'Uložit volbu',
    necessary: 'Nezbytné',
    necessaryText: 'Ukládá vaši volbu ohledně cookies. Vždy zapnuto.',
    analytics: 'Analytické',
    analyticsText: 'Pomáhá nám pochopit, jak návštěvníci web používají.',
  },
};

const LANG = TEXTS[document.documentElement.lang] ? document.documentElement.lang : 'en';
const TEXT = TEXTS[LANG];

/* Analytics placeholder. Runs only after the visitor has agreed. */
function loadAnalytics() {
  // TODO: add your analytics script, for example:
  // const script = document.createElement('script');
  // script.src = 'https://analytics.example.com/script.js';
  // script.async = true;
  // document.head.append(script);
}

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ==========================================================================
   Contact details from SITE
   ========================================================================== */
function initSiteDetails() {
  const { street, postalCode, city, country, countryCode } = SITE.address;
  const text = {
    name: SITE.name,
    phone: SITE.phone,
    email: SITE.email,
    address: `${street}, ${postalCode} ${city}, ${country[LANG]}`,
  };
  const href = {
    phone: `tel:${SITE.phone.replace(/[^\d+]/g, '')}`,
    email: `mailto:${SITE.email}`,
    instagram: SITE.instagram,
    facebook: SITE.facebook,
    linkedin: SITE.linkedin,
  };

  $$('[data-site]').forEach((el) => {
    const key = el.dataset.site;
    if (text[key] && el.textContent !== text[key]) el.textContent = text[key];
    if (href[key]) el.href = href[key];
  });

  document.title = document.title.replace('[COMPANY NAME]', SITE.name);

  const schema = $('#business-schema');
  if (schema) {
    const data = JSON.parse(schema.textContent);
    Object.assign(data, { name: SITE.name, telephone: SITE.phone, email: SITE.email });
    Object.assign(data.address, { streetAddress: street, postalCode, addressLocality: city, addressCountry: countryCode });
    schema.textContent = JSON.stringify(data);
  }
}

/* ==========================================================================
   Header: light variant, mobile menu, active link
   ========================================================================== */
function initHeader() {
  const header = $('#site-header');
  if (!header) return;

  const burger = $('.burger', header);
  const menu = $('#mobile-menu');
  const outside = [$('#main'), $('.site-footer')];
  let menuOpen = false;
  let pastHero = false;

  const updateVariant = () => header.classList.toggle('is-light', pastHero || menuOpen);

  // The nav turns light once the hero has scrolled up behind it
  new IntersectionObserver(([entry]) => {
    pastHero = !entry.isIntersecting;
    updateVariant();
  }, { rootMargin: '-80px 0px 0px 0px' }).observe($('#home'));

  const setMenu = (open) => {
    menuOpen = open;
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? TEXT.closeMenu : TEXT.openMenu);
    document.body.classList.toggle('is-locked', open);
    outside.forEach((el) => { el.inert = open; });
    updateVariant();
  };

  burger.addEventListener('click', () => setMenu(!menuOpen));
  header.addEventListener('click', (event) => {
    if (menuOpen && event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches && menuOpen) setMenu(false);
  });

  // Active link: the section that crosses a line 40% down the window
  const links = $$('.nav-desktop a, .mobile-menu li a', header);
  const spy = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-40% 0px -60% 0px' });
  $$('main > section[id]').forEach((section) => spy.observe(section));
}

/* ==========================================================================
   Scroll animations: fade-up and counting numbers
   ========================================================================== */

/* Calls run(element) once, when the element scrolls into view */
function onceVisible(elements, run, options) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      observer.unobserve(target);
      run(target);
    });
  }, options);
  elements.forEach((el) => observer.observe(el));
}

function initReveal() {
  if (reducedMotion.matches) return;
  // The observer reports every element once at the start. Only those below the window
  // are hidden, so nothing that is already on screen flashes on load.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (isIntersecting) {
        target.classList.add('is-visible');
        observer.unobserve(target);
      } else if (boundingClientRect.top > window.innerHeight) {
        target.classList.add('reveal');
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => observer.observe(el));
}

function initCounters() {
  if (reducedMotion.matches) return;
  const duration = 1600;

  const count = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  onceVisible($$('[data-count]'), count, { threshold: 0.6 });
}

/* ==========================================================================
   Gallery: arrow buttons and mouse drag (touch, trackpad and keyboard work natively)
   ========================================================================== */
function initPhotoStrip() {
  const strip = $('.photo-strip');
  if (!strip) return;
  const maxScroll = () => strip.scrollWidth - strip.clientWidth;

  let startX = 0;
  let startScroll = 0;
  const isDragging = () => strip.classList.contains('is-dragging');
  strip.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    startX = event.clientX;
    startScroll = strip.scrollLeft;
    strip.setPointerCapture(event.pointerId);
    strip.classList.add('is-dragging');
  });
  strip.addEventListener('pointermove', (event) => {
    if (isDragging()) strip.scrollLeft = startScroll - (event.clientX - startX);
  });
  ['pointerup', 'pointercancel'].forEach((type) => {
    strip.addEventListener(type, () => strip.classList.remove('is-dragging'));
  });
  strip.addEventListener('dragstart', (event) => event.preventDefault());

  // Arrow buttons move the strip by one photo. A vertical mouse wheel always scrolls the page.
  const nav = $('.gallery-head__nav');
  if (!nav) return;
  const prev = $('[data-gallery="prev"]', nav);
  const next = $('[data-gallery="next"]', nav);
  const step = () => strip.firstElementChild.offsetWidth + parseFloat(getComputedStyle(strip).columnGap || 0);

  const updateButtons = () => {
    prev.disabled = strip.scrollLeft <= 1;
    next.disabled = strip.scrollLeft >= maxScroll() - 1;
  };
  const move = (direction) => {
    strip.scrollBy({ left: direction * step(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  strip.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons, { passive: true });
  nav.hidden = false;
  updateButtons();
}

/* ==========================================================================
   FAQ: smooth height for <details> (opens and closes without JavaScript too)
   ========================================================================== */
function initAccordion() {
  $$('.accordion__item').forEach((item) => {
    const panel = $('.accordion__panel', item);
    let animation = null;

    $('summary', item).addEventListener('click', (event) => {
      if (reducedMotion.matches) return;
      event.preventDefault();

      const opening = !item.open || item.classList.contains('is-closing');
      const from = item.open ? panel.offsetHeight : 0;
      animation?.cancel();
      item.classList.toggle('is-closing', !opening);
      if (opening) item.open = true;
      const to = opening ? panel.scrollHeight : 0;

      animation = panel.animate({ height: [`${from}px`, `${to}px`] }, { duration: 300, easing: 'ease' });
      animation.onfinish = () => {
        animation = null;
        if (!opening) item.open = false;
        item.classList.remove('is-closing');
      };
    });
  });
}

/* ==========================================================================
   Contact form
   ========================================================================== */
function initForm() {
  const form = $('#quote-form');
  if (!form) return;
  const status = $('#form-status');
  const button = $('button[type="submit"]', form);
  const buttonText = $('.button__text', button);
  const fields = $$('input:not([name="_gotcha"])', form);

  // Returns an error message, or '' when the field is valid
  const check = (field) => {
    const value = field.value.trim();
    const isEmpty = field.type === 'checkbox' ? !field.checked : !value;
    if (field.required && isEmpty) return TEXT.form.required[field.name];

    switch (field.name) {
      case 'phone': {
        const digits = value.replace(/\D/g, '').length;
        return /^[+\d\s()./-]+$/.test(value) && digits >= 6 && digits <= 15 ? '' : TEXT.form.phone;
      }
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? '' : TEXT.form.email;
      case 'area_m2':
        return field.validity.valid ? '' : TEXT.form.area;
      case 'photos': {
        const files = [...field.files];
        const size = files.reduce((sum, file) => sum + file.size, 0);
        if (files.some((file) => !file.type.startsWith('image/'))) return TEXT.form.photosType;
        return files.length > 5 || size > 10 * 1024 * 1024 ? TEXT.form.photosLimit : '';
      }
      default:
        return '';
    }
  };

  const validate = (field) => {
    const message = check(field);
    $(`#${field.id}-error`).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  };

  const showStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  };

  // After a first error, check the field again while the visitor corrects it
  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.type === 'file' || field.hasAttribute('aria-invalid')) validate(field);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    showStatus('');

    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) { invalid[0].focus(); return; }

    if (!SITE.formEndpoint) { showStatus(TEXT.form.demo); return; }

    const label = buttonText.textContent;
    button.disabled = true;
    buttonText.textContent = TEXT.form.sending;
    try {
      const data = new FormData(form);
      if (!$('#photos').files.length) data.delete('photos'); // some services reject empty files
      const response = await fetch(SITE.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Form endpoint answered with ${response.status}`);
      form.reset();
      showStatus(TEXT.form.success);
    } catch (error) {
      console.error(error);
      showStatus(TEXT.form.failed(), true);
    } finally {
      button.disabled = false;
      buttonText.textContent = label;
    }
  });
}

/* ==========================================================================
   Cookie consent: nothing optional loads before the visitor agrees
   ========================================================================== */
function initCookies() {
  const KEY = 'cookie-consent';
  const t = TEXT.cookies;

  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
  };
  const isAllowed = () => read()?.analytics === true;

  const banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.hidden = true;
  banner.tabIndex = -1;
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.innerHTML = `
    <div>
      <h2 id="cookie-title">${t.title}</h2>
      <p>${t.text} <a href="privacy.html">${t.privacy}</a></p>
    </div>
    <div class="cookie-options" hidden>
      <label class="cookie-option">
        <input type="checkbox" checked disabled>
        <span><strong>${t.necessary}</strong><br>${t.necessaryText}</span>
      </label>
      <label class="cookie-option">
        <input type="checkbox" id="cookie-analytics">
        <span><strong>${t.analytics}</strong><br>${t.analyticsText}</span>
      </label>
    </div>
    <div class="button-row">
      <button class="button" type="button" data-action="accept">${t.accept}</button>
      <button class="button" type="button" data-action="decline">${t.decline}</button>
      <button class="button" type="button" data-action="save" hidden>${t.save}</button>
      <button class="link-button" type="button" data-action="settings">${t.settings}</button>
    </div>`;
  // Placed first on the page, so keyboard users reach it right after the skip link
  $('.skip-link').after(banner);

  const control = (action) => $(`[data-action="${action}"]`, banner);
  const analytics = $('#cookie-analytics', banner);
  let opener = null;

  const open = (withSettings) => {
    banner.classList.toggle('is-expanded', withSettings);
    $('.cookie-options', banner).hidden = !withSettings;
    control('save').hidden = !withSettings;
    control('settings').hidden = withSettings;
    analytics.checked = isAllowed();
    banner.hidden = false;
  };

  const save = (allowed) => {
    const wasAllowed = isAllowed();
    try {
      localStorage.setItem(KEY, JSON.stringify({ analytics: allowed, date: new Date().toISOString() }));
    } catch { /* storage is blocked: the banner will be shown again next time */ }
    banner.hidden = true;
    opener?.focus();
    if (allowed && !wasAllowed) loadAnalytics();
    if (!allowed && wasAllowed) window.location.reload(); // stops scripts that are already running
  };

  control('accept').addEventListener('click', () => save(true));
  control('decline').addEventListener('click', () => save(false));
  control('save').addEventListener('click', () => save(analytics.checked));
  control('settings').addEventListener('click', () => { open(true); analytics.focus(); });

  // "Cookie settings" in the footer lets visitors change their choice later
  $$('[data-cookie-settings]').forEach((button) => button.addEventListener('click', () => {
    opener = button;
    open(true);
    banner.focus();
  }));

  if (!read()) open(false);
  else if (isAllowed()) loadAnalytics();
}

/* The script is loaded with "defer", so the page is ready at this point */
initSiteDetails();
initHeader();
initReveal();
initCounters();
initPhotoStrip();
initAccordion();
initForm();
initCookies();
