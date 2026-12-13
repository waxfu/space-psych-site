/* ============================================================
   SPACE — общий скрипт сайта
   Здесь: контакты (поменяйте на свои), шапка, подвал,
   мобильное меню, окно записи на консультацию.
   ============================================================ */

/* === ВАШИ КОНТАКТЫ — поменяйте здесь на реальные === */
const SITE = {
  phone: '+7 (900) 123-45-67',        // телефон (сейчас заглушка)
  phoneHref: 'tel:+79001234567',      // ссылка для звонка
  telegram: '@space_help',            // название аккаунта Telegram (заглушка)
  telegramHref: 'https://t.me/space_help', // ссылка на Telegram
  chatNote: 'Чат в приложении Space', // подпись у чата
};

/* ---------- Шапка и подвал (одинаковы на всех страницах) ---------- */

const NAV_ITEMS = [
  { href: 'index.html', label: 'Главная' },
  { href: 'therapy.html', label: 'Терапия' },
  { href: 'psychologists.html', label: 'Психологи' },
  { href: 'contact.html', label: 'Связь с нами' },
];

function isActive(href) {
  const page = location.pathname.split('/').pop() || 'index.html';
  return href === page || (href === 'index.html' && page === '');
}

function headerHTML() {
  const nav = NAV_ITEMS.map(
    (n) => `<li><a href="${n.href}" class="${isActive(n.href) ? 'is-active' : ''}">${n.label}</a></li>`
  ).join('');
  return `
  <div class="site-header__inner">
    <a class="logo" href="index.html" aria-label="Space — на главную">Space</a>
    <nav class="main-nav" aria-label="Основное меню">
      <ul>${nav}</ul>
    </nav>
    <div class="header-cta">
      <a class="btn btn--primary" href="podbor.html">Подобрать психолога</a>
    </div>
    <button class="burger" aria-expanded="false" aria-controls="mobile-nav" aria-label="Открыть меню">
      <span></span><span></span><span></span>
    </button>
  </div>
  <nav class="mobile-nav" id="mobile-nav" hidden aria-label="Мобильное меню">
    <ul>${nav}</ul>
    <a class="btn btn--primary" href="podbor.html">Подобрать психолога</a>
  </nav>`;
}

function footerHTML() {
  const nav = NAV_ITEMS.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
  return `
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="footer-logo" href="index.html">Space</a>
        <p style="margin-top:12px">Сервис онлайн-психологии. Верните тепло, понимание и радость в ваш дом — начните с одного шага.</p>
      </div>
      <div>
        <p class="footer-title">Разделы</p>
        <ul class="footer-list">${nav}<li><a href="podbor.html">Подобрать психолога</a></li></ul>
      </div>
      <div>
        <p class="footer-title">Связь</p>
        <ul class="footer-list">
          <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
          <li><a href="${SITE.telegramHref}" target="_blank" rel="noopener">Telegram ${SITE.telegram}</a></li>
          <li><a href="contact.html">Чат Space</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span data-year></span> Space. Все консультации конфиденциальны.</span>
      <span>Мы работаем ежедневно с 9:00 до 21:00</span>
    </div>
  </div>`;
}

/* ---------- Инициализация шапки/подвала ---------- */

function initLayout() {
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML = headerHTML();
    const burger = header.querySelector('.burger');
    const mobileNav = header.querySelector('#mobile-nav');
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      }
    });
  }
  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = footerHTML();
    const y = footer.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  }
}

/* ---------- Появление блоков при прокрутке ---------- */

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Окно записи на консультацию ---------- */

const modalOverlay = document.createElement('div');
modalOverlay.className = 'modal-overlay';
modalOverlay.innerHTML = `
  <div class="modal" role="dialog" aria-modal="true" aria-label="Окно записи на консультацию">
    <button class="modal__close" type="button" aria-label="Закрыть окно">×</button>
    <div class="modal__body"></div>
  </div>`;
document.body.appendChild(modalOverlay);

const modalBody = modalOverlay.querySelector('.modal__body');
const modalClose = modalOverlay.querySelector('.modal__close');

function openModal(html) {
  modalBody.innerHTML = html;
  modalOverlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  const first = modalBody.querySelector('input, button, select, textarea');
  if (first) first.focus();
}
function closeModal() {
  modalOverlay.classList.remove('is-open');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function thanksHTML(name) {
  return `
  <div class="thanks">
    <div class="thanks__icon" aria-hidden="true">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M8 21.5L15 28.5L32 10" stroke="#f87c7b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <h3 id="modal-title">Спасибо${name ? ', ' + name : ''}!</h3>
    <p>Заявка отправлена. Администратор Space свяжется с вами в ближайшее время, чтобы подтвердить встречу и ответить на вопросы.</p>
    <button class="btn btn--primary mt-16" type="button" data-close>Хорошо</button>
  </div>`;
}

/* Форма записи */
function bookingFormHTML(psy, concernsNote) {
  return `
  <h3 id="modal-title">Запись на консультацию</h3>
  ${psy ? `
  <div class="modal__psy">
    ${avaHTML(psy)}
    <div>
      <p class="modal__psy-name">${psy.name}</p>
      <p class="modal__psy-role">${psy.role}</p>
    </div>
    <div class="modal__psy-price">${formatPrice(psy.price)}<small>50 минут</small></div>
  </div>` : ''}
  ${concernsNote ? `<div class="selected-summary">${concernsNote}</div>` : ''}
  <form data-booking novalidate>
    <div class="form-grid">
      <div class="field">
        <label for="bk-name">Как вас зовут *</label>
        <input class="input" id="bk-name" name="name" autocomplete="name" placeholder="Например, Мария">
        <p class="field__error">Пожалуйста, напишите ваше имя (хотя бы 2 буквы).</p>
      </div>
      <div class="field">
        <label for="bk-phone">Телефон *</label>
        <input class="input" id="bk-phone" name="phone" type="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__">
        <p class="field__error">Проверьте номер — нужно не меньше 10 цифр.</p>
      </div>
    </div>
    <div class="field">
      <label for="bk-format">Как удобнее встретиться</label>
      <select class="select" id="bk-format" name="format">
        <option value="Видео-встреча">Видео-встреча онлайн</option>
        <option value="Переписка в чате">Переписка в чате</option>
        <option value="Офлайн, в кабинете">Офлайн, в кабинете</option>
        <option value="Ещё не знаю">Ещё не знаю — подскажите</option>
      </select>
    </div>
    <div class="field">
      <label for="bk-comment">Коротко о запросе <span style="font-weight:600;color:var(--ink-50)">(по желанию)</span></label>
      <textarea class="textarea" id="bk-comment" name="comment" placeholder="Что вас беспокоит? Это помогает подобрать формат встречи"></textarea>
    </div>
    <div class="field">
      <label class="checkbox">
        <input type="checkbox" name="consent">
        <span>Согласен(а) на обработку персональных данных и с тем, что мне перезвонят по указанному номеру</span>
      </label>
    </div>
    <button class="btn btn--primary btn--big" type="submit" style="width:100%">Отправить заявку</button>
    <p class="field__hint center mt-16">Первичная встреча — знакомство с психологом. Если не подойдёт, подберём другого специалиста бесплатно.</p>
  </form>`;
}

function initBookingForm(form, psy) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    const nameF = form.querySelector('#bk-name');
    const phoneF = form.querySelector('#bk-phone');
    const consent = form.querySelector('input[name="consent"]');

    const nameOk = nameF.value.trim().length >= 2;
    const digits = phoneF.value.replace(/\D/g, '');
    const phoneOk = digits.length >= 10;
    const consentOk = consent.checked;

    nameF.closest('.field').classList.toggle('has-error', !nameOk);
    phoneF.closest('.field').classList.toggle('has-error', !phoneOk);
    consent.closest('.checkbox').classList.toggle('has-error', !consentOk);

    if (!nameOk || !phoneOk || !consentOk) { ok = false; }

    if (ok) {
      /* TODO: сейчас заявка никуда не отправляется (имитация).
         Когда захотите получать заявки в Telegram или на почту —
         скажите, и мы подключим отправку. */
      openModal(thanksHTML(nameF.value.trim()));
    }
  });
}

function openBooking(psy, concernsNote) {
  openModal(bookingFormHTML(psy, concernsNote));
  const form = modalBody.querySelector('[data-booking]');
  if (form) initBookingForm(form, psy);
}

/* Кнопки «Записаться» на карточках */
document.addEventListener('click', (e) => {
  const bookBtn = e.target.closest('[data-book]');
  if (bookBtn) {
    const psy = (typeof PSYCHOLOGISTS !== 'undefined')
      ? PSYCHOLOGISTS.find((p) => p.id === bookBtn.dataset.book) : null;
    openBooking(psy || undefined);
  }
  const closeBtn = e.target.closest('[data-close]');
  if (closeBtn) closeModal();
});

/* ---------- Запуск ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initLayout();
  initReveal();
});
