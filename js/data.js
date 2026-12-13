/* ============================================================
   SPACE — данные сайта
   Здесь хранятся: список тем (проблем) и карточки психологов.
   Чтобы заменить психолога-заглушку на реального специалиста,
   просто поменяйте его блок ниже (имя, описание, темы, цену).
   ============================================================ */

/* --- Темы, с которыми помогают психологи --- */
const CONCERNS = [
  { id: 'anxiety',     label: 'Тревога и стресс' },
  { id: 'mood',        label: 'Эмоции и подавленность' },
  { id: 'selfesteem',  label: 'Самооценка и уверенность' },
  { id: 'relations',   label: 'Отношения в паре' },
  { id: 'family',      label: 'Семья и дети' },
  { id: 'kids',        label: 'Детская и подростковая психология' },
  { id: 'burnout',     label: 'Выгорание и работа' },
  { id: 'trauma',      label: 'Травма и утрата' },
];

/* --- Психологи ---
   photo: путь к фото (или null — тогда покажутся инициалы)
   price: цена консультации в рублях (50 минут)
   years: опыт в годах
   concerns: id тем из списка выше, с которыми работает специалист
*/
const PSYCHOLOGISTS = [
  {
    id: 'surkova',
    name: 'Суркова Анна Андреевна',
    role: 'Детский и подростковый психолог',
    about: 'Сертифицированный детский и подростковый консультативный психолог, специалист по травмотерапии у детей. Помогает детям и родителям находить общий язык, справляться со страхами и трудными переживаниями.',
    photo: 'images/surkova-anna.png',
    price: 2500,
    years: 9,
    concerns: ['kids', 'family', 'trauma', 'anxiety'],
    featured: true,
  },
  {
    id: 'kuznetsova',
    name: 'Кузнецова Мария Сергеевна',
    role: 'Клинический психолог, КПТ-терапевт',
    about: 'Работает с тревогой, паническими атаками и подавленным настроением. Помогает понять причины состояния и освоить практические техники, которые работают уже после первых встреч.',
    photo: null,
    avaColor: '#d8e7f8',
    price: 2200,
    years: 7,
    concerns: ['anxiety', 'mood', 'burnout', 'selfesteem'],
  },
  {
    id: 'lebedev',
    name: 'Лебедев Дмитрий Павлович',
    role: 'Семейный психолог, системный терапевт',
    about: 'Помогает парам и семьям выстраивать доверительные отношения, проходить через кризисы и конфликты, сохранять тепло и понимание в семье.',
    photo: null,
    avaColor: '#fdeceb',
    price: 3000,
    years: 11,
    concerns: ['relations', 'family', 'mood'],
  },
  {
    id: 'ilyina',
    name: 'Ильина Ольга Владимировна',
    role: 'Гештальт-терапевт',
    about: 'Сопровождает в вопросах самооценки, поиска себя и выгорания. Помогает услышать свои желания, выстроить личные границы и вернуть радость в повседневную жизнь.',
    photo: null,
    avaColor: '#e7eefd',
    price: 2000,
    years: 5,
    concerns: ['selfesteem', 'relations', 'burnout', 'mood'],
  },
];

/* ============================================================
   Дальше — функции вывода карточек (можно не трогать)
   ============================================================ */

const formatPrice = (n) => n.toLocaleString('ru-RU') + ' ₽';

const concernLabel = (id) => {
  const c = CONCERNS.find((c) => c.id === id);
  return c ? c.label : id;
};

const yearsLabel = (n) => {
  const last = n % 10, tens = n % 100;
  let word = 'лет';
  if (last === 1 && tens !== 11) word = 'год';
  else if (last >= 2 && last <= 4 && (tens < 12 || tens > 14)) word = 'года';
  return `${n} ${word} опыта`;
};

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('');
}

/* Аватар: фото или инициалы на цветном фоне */
function avaHTML(psy, cls) {
  if (psy.photo) {
    return `<div class="psy-card__ava${cls ? ' ' + cls : ''}"><img src="${psy.photo}" alt="Фото: ${psy.name}"></div>`;
  }
  const bg = psy.avaColor || '#d8e7f8';
  return `<div class="psy-card__ava${cls ? ' ' + cls : ''}" style="background:${bg}" aria-hidden="true">${initials(psy.name)}</div>`;
}

function tagsHTML(psy) {
  return `<ul class="tags">${psy.concerns.map((c) => `<li>${concernLabel(c)}</li>`).join('')}</ul>`;
}

/* Насколько психолог подходит под выбранные темы */
function matchScore(psy, selected) {
  if (!selected || !selected.length) return 0;
  return psy.concerns.filter((c) => selected.includes(c)).length;
}

/* Склонение слова «тема» */
function topicsWord(n) {
  const last = n % 10, tens = n % 100;
  if (last === 1 && tens !== 11) return 'теме';
  if (last >= 2 && last <= 4 && (tens < 12 || tens > 14)) return 'темам';
  return 'темам';
}

/* Карточка психолога для каталога */
function psyCardHTML(psy, opts = {}) {
  const score = opts.scores ? (opts.scores[psy.id] || 0) : 0;
  const badge = score
    ? `<span class="match-badge"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6.5L4.5 9L10 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>подходит по ${score} ${topicsWord(score)}</span>`
    : '';
  return `
  <article class="psy-card reveal" data-psy="${psy.id}">
    ${avaHTML(psy)}
    <div class="psy-card__body">
      <h3 class="psy-card__name">${psy.name}</h3>
      <p class="psy-card__role">${psy.role}</p>
      ${tagsHTML(psy)}
      <p class="psy-card__meta">${yearsLabel(psy.years)}</p>
      <div class="psy-card__footer">
        <span class="price">${formatPrice(psy.price)}<small>консультация 50 минут</small></span>
        <button class="btn btn--primary btn--small" data-book="${psy.id}" type="button">Записаться</button>
        ${badge}
      </div>
    </div>
  </article>`;
}

/* Отрисовка списка психологов в контейнер */
function renderPsyList(container, list, opts = {}) {
  if (!container) return;
  if (!list.length) {
    container.innerHTML = `<div class="empty-note">По этим темам пока нет специалистов — но мы обязательно поможем: <a class="inline-link" href="contact.html">напишите нам</a>, и подберём психолога под ваш запрос.</div>`;
    return;
  }
  container.innerHTML = list.map((p) => psyCardHTML(p, opts)).join('');
  container.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

/* Отсортировать психологов по выбранным темам: сначала наибольшее число совпадений */
function psychologistsByConcerns(selected) {
  if (!selected || !selected.length) {
    return { list: PSYCHOLOGISTS.slice(), scores: {} };
  }
  const withScore = PSYCHOLOGISTS
    .map((p) => ({ p, score: matchScore(p, selected) }))
    .sort((a, b) => b.score - a.score || b.p.years - a.p.years);
  const matched = withScore.filter((x) => x.score > 0);
  const arr = matched.length ? matched : withScore;
  const scores = {};
  arr.forEach((x) => { scores[x.p.id] = x.score; });
  return { list: arr.map((x) => x.p), scores };
}
