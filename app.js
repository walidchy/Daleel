// The page itself: directory, checklists, dates and exports. Texts are in guides.js, sums and dates in tools.js.
const byId = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const kinds = ['first', 'renew', 'local', 'abroad'];
const people = ['adult', 'protected'];
const storageKey = 'daleel.passport.v1';
const listKey = (id = current) => id === 'passport' ? state.kind + '-' + state.guardian : id;
let state = { kind: 'first', guardian: 'adult', lang: 'fr', checked: [], lists: {}, dates: {}, plan: [], compact: false };
let afterHome;
let pendingOnly = false;
let theme = 'every';
let copyTimer;
let persistent = true;
// Keep empty strings for cleared dates in older saved records.
const datesOf = record => Object.fromEntries(Object.entries(record?.dates || {}).filter(([, date]) => date === '' || isDate(date)));
function readRecord() {
  const value = localStorage.getItem(storageKey);
  try { return JSON.parse(value); } catch { return null; }
}
try {
  const saved = readRecord();
  if (saved && kinds.includes(saved.kind) && people.includes(saved.guardian)
      && ['fr', 'ary'].includes(saved.lang) && Array.isArray(saved.checked) && saved.lists && typeof saved.lists === 'object') {
    state = {
      ...state,
      kind: saved.kind,
      guardian: saved.guardian,
      lang: saved.lang,
      checked: [...new Set(saved.checked.filter(item => typeof item === 'string'))],
      lists: Object.fromEntries(Object.entries(saved.lists).filter(([, items]) => Array.isArray(items))),
      plan: planOf(saved),
      compact: saved.compact === true,
      dates: datesOf(saved)
    };
  }
} catch {
  // A damaged or inaccessible record should not prevent starting a fresh list.
}

let current;
const isPassport = () => current === 'passport';

function enter(slug) {
  for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
  refresh();
  const shared = readLink(slug);
  current = Object.hasOwn(guides, slug) ? slug : null;
  pendingOnly = false;
  state.checked = state.lists[listKey()] || [];
  byId('help').open = false;
  render();
  byId('lost').hidden = !!shared || !slug || !!current || slug === 'main-content';
  if (shared) {
    showPlan(shared);
    // Keep the shared selection out of later guide navigation and reloads.
    history.replaceState(history.state, '', location.pathname + location.search);
  } else if (!current && afterHome) {
    afterHome();
    afterHome = null;
  } else if (slug !== 'main-content') {
    window.scrollTo(0, 0);
    document.querySelector('h1').focus({ preventScroll: true });
  }
}

// The door that a visitor picks grows into the large one, and shrinks back on the way out.
function route() {
  const slug = location.hash.slice(1);
  const left = current;
  if (left === undefined || !document.startViewTransition || still.matches) return enter(slug);
  const small = id => byId('cards').querySelector(`[data-door="${CSS.escape(id || '-')}"]`);
  const from = left ? null : small(slug);
  if (from) from.style.viewTransitionName = 'door';
  document.startViewTransition(() => {
    enter(slug);
    const to = current ? null : small(left);
    if (to) to.style.viewTransitionName = 'door';
  }).finished.then(() => {
    for (const door of byId('cards').querySelectorAll('.door')) door.style.viewTransitionName = '';
  });
}

function normalize(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\p{M}ـ]/gu, '').replace(/ى/g, 'ي')
    .replace(/[’'.,/–-]+/g, ' ').replace(/\s+/g, ' ').trim();
}

// Keep the meaningful words in everyday French and Darija queries.
const fillers = new Set('je veux mon ma mes le la les l des de du d un une pour comment faire obtenir بغيت نخرج ناخد ناخذ نطلب نحجز ديال كيفاش ندير باش ديالي bghit brit dyal kifach kifax ndir nkhrej nakhod nakhd nkhrj n5rej f lya liya'.split(' '));
function searchTerms(query) {
  const words = normalize(query).replace(/^(j ai |je voudrais |بغيت نعرف |بغيت ندفع |bghit ndfe3 )/, '').split(' ');
  const specific = words.filter(word => !fillers.has(word));
  return specific.length ? specific : words;
}

// One omitted, extra, replaced or transposed letter.
function nearWord(term, word) {
  if (Math.abs(term.length - word.length) > 1) return false;
  let i = 0;
  while (i < term.length && term[i] === word[i]) i++;
  if (term.length > word.length) return term.slice(i + 1) === word.slice(i);
  if (word.length > term.length) return word.slice(i + 1) === term.slice(i);
  return term.slice(i + 1) === word.slice(i + 1) ||
    (term[i] === word[i + 1] && word[i] === term[i + 1] && term.slice(i + 2) === word.slice(i + 2));
}

// Words search every guide. Without any, the chosen theme decides.
function filterCards() {
  const query = byId('query');
  query.dir = query.value ? 'auto' : document.documentElement.dir;
  suggestKey(query.value);
  const terms = searchTerms(query.value);
  const chosen = query.value.trim() ? 'every' : theme;
  // Prefer exact vocabulary. A nearby spelling is considered only when no guide matches.
  const cards = [...byId('cards').children];
  const broad = cards.filter(card => terms.every(term => card.dataset.search.includes(term)));
  const matches = broad.length ? broad : cards.filter(card =>
    terms.every(term => card.dataset.search.includes(term) ||
      (term.length >= 5 && card.dataset.search.split(' ').some(word => nearWord(term, word)))));
  for (const card of cards) card.hidden = !matches.includes(card) || !(chosen === 'every' || chosen === card.dataset.theme);
  for (const button of byId('themes').children) button.setAttribute('aria-pressed', String(button.value === chosen));
  const total = byId('cards').querySelectorAll('a:not([hidden])').length;
  byId('empty').hidden = !!total;
  byId('results').textContent = local([`${total} guide${total === 1 ? '' : 's'}`, `${total} ${total > 2 && total < 11 ? 'أدلة' : 'دليل'}`]);
  byId('restore').hidden = !!total;
}

function renderThemes() {
  byId('themes').setAttribute('aria-label', t('themes'));
  byId('themes').replaceChildren(...['every', ...Object.keys(themes)].map(id => {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = id;
    button.textContent = id === 'every' ? t('every') : local(themes[id]);
    button.onclick = () => {
      theme = id;
      byId('query').value = '';
      filterCards();
    };
    return button;
  }));
}

// The dates kept in the guides, nearest first. Those that have passed close the list.
function renderDates() {
  const dates = Object.keys(guides).flatMap(datesFor)
    .sort((a, b) => (a.days < 0) - (b.days < 0) || a.days - b.days);
  byId('dates').hidden = !dates.length;
  byId('dates').querySelector('ul').replaceChildren(...dates.map(({ id, date, days, label }) => {
    const item = document.createElement('li');
    item.innerHTML = '<a><strong></strong><span></span><b></b></a>';
    const link = item.firstChild;
    link.href = '#' + id;
    link.className = days < 0 ? 'past' : days < 8 ? 'soon' : '';
    link.children[0].textContent = local(guides[id].title) + (milestones[id] ? ' · ' + label : '');
    link.children[1].textContent = local(longDate(date));
    link.children[2].textContent = local(distance(days));
    return item;
  }));
}

function renderNumbers() {
  byId('numbers').querySelector('ul').replaceChildren(...numbers.map(([number, icon, name, hint]) => {
    const item = document.createElement('li');
    item.innerHTML = `<a href="tel:${number}"><svg aria-hidden="true"><use href="#i-${icon}"/></svg><b dir="ltr">${number}</b><span><strong></strong><small></small></span></a>`;
    item.querySelector('strong').textContent = local(name);
    item.querySelector('small').textContent = local(hint);
    return item;
  }));
}

// How far a guide has come, from 0 to 1. Its door stands open by the same share.
function progressOf(id) {
  const keys = requirements(id).map(([key]) => key);
  const checked = state.lists[listKey(id)] || [];
  return { count: keys.filter(key => checked.includes(key)).length, total: keys.length };
}

function renderLayout() {
  byId('cards').classList.toggle('compact', state.compact);
  byId('layout').querySelector('use').setAttribute('href', state.compact ? '#i-grid' : '#i-list-ordered');
  byId('layout').querySelector('span').textContent = t(state.compact ? 'gallery' : 'compact');
}
byId('layout').onclick = () => {
  refresh();
  state.compact = !state.compact;
  store();
  renderLayout();
};
byId('restore').onclick = () => {
  byId('query').value = '';
  theme = 'every';
  filterCards();
  byId('query').focus();
};

const directoryCards = new Map();
function renderDirectory() {
  renderJourneys();
  renderLayout();
  byId('query').placeholder = t('search');
  byId('query').setAttribute('aria-label', t('search'));
  // The door artwork contains many SVG paths. Keep it across visits and update only progress and labels.
  for (const [id, guide] of Object.entries(guides)) {
    const card = directoryCards.get(id) || document.createElement('a');
    const { count, total } = progressOf(id);
    if (!directoryCards.has(id)) {
      card.className = 'tile';
      card.href = '#' + id;
      card.dataset.theme = guide.theme;
      card.dataset.search = normalize([guide.tags, ...guide.title, ...guide.scope, ...guide.subtitle].join(' '));
      card.innerHTML = Doors.door(id, count / total) + '<span class="caption"><strong></strong><span class="other"></span><span class="about"></span></span>';
      directoryCards.set(id, card);
      byId('cards').append(card);
    } else {
      card.firstElementChild.style.setProperty('--open', count / total);
      card.querySelector('b')?.remove();
    }
    card.querySelector('strong').textContent = local(guide.title);
    showOther(card.querySelector('.other'), guide.title);
    card.querySelector('.about').textContent = local(guide.subtitle);
    if (count) {
      const badge = document.createElement('b');
      badge.textContent = count === total ? t('complete') : `${count} / ${total} · ${local(['Reprendre', 'كمل'])}`;
      card.querySelector('.caption').append(badge);
    }
  }
  renderThemes();
  renderDates();
  renderNumbers();
  filterCards();
}

// The same title in the second language, because papers and offices use both.
function showOther(element, pair) {
  const french = state.lang === 'fr';
  element.lang = french ? 'ary' : 'fr';
  element.dir = french ? 'rtl' : 'ltr';
  element.textContent = pair[french ? 1 : 0];
}

byId('query').oninput = () => { theme = 'every'; filterCards(); };
byId('query').onkeydown = event => {
  const found = byId('cards').querySelectorAll('a:not([hidden])');
  if (event.key === 'Enter' && event.target.value.trim() && found.length === 1) found[0].click();
};
window.addEventListener('hashchange', route);
document.querySelector('.skip-link').onclick = event => {
  event.preventDefault();
  document.querySelector('h1').focus();
};

const local = pair => pair[state.lang === 'fr' ? 0 : 1];
function t(key, id = current) {
  const guide = guides[id];
  const step = guide?.steps?.find(row => row[0] === key);
  if (step) return local(step.slice(1, 3));
  return local(guide?.[key] || (id !== 'passport' && general[key]) || copy[key] || general[key]);
}

function requirements(id = current) {
  if (!id) return [];
  if (id !== 'passport') return guides[id].steps.map(([key,,,fr,ary]) => [key, local([fr,ary])]);
  const represented = state.guardian === 'protected';
  const rows = [
    ['form', local(copy[represented ? 'proxy' : 'self'])],
    ['identity', local(copy.identityText)],
    ['photo', local(copy.photoText)]
  ];
  if (represented) rows.push(['authority', local(copy.authorityText)]);
  if (state.kind === 'renew') rows.push(['previous', local(copy.previousText)]);
  if (['local', 'abroad'].includes(state.kind)) {
    rows.push(['loss', local(copy[state.kind + 'Text']) + (represented ? ' ' + local(copy.representative) : '')]);
  }
  return rows;
}

function profileText(id = current) {
  if (id !== 'passport') return t('scope', id);
  return [t(state.kind, id), t(state.guardian, id)].join(' · ');
}

function updateFilter() {
  byId('all').setAttribute('aria-pressed', String(!pendingOnly));
  byId('remaining').setAttribute('aria-pressed', String(pendingOnly));
  for (const label of byId('items').children) {
    label.hidden = pendingOnly && label.querySelector('input').checked;
  }
}

function refreshConnection() {
  byId('offline').hidden = navigator.onLine;
}

// Other tabs save too. What they changed is read again before anything is written, so that no tab undoes another.
function refresh() {
  if (!persistent) return;
  try {
    const saved = readRecord();
    if (!saved) return;
    state.lists = Object.fromEntries(Object.entries(saved.lists || {}).filter(([, items]) => Array.isArray(items)));
    state.dates = datesOf(saved);
    state.plan = planOf(saved);
  } catch {
    persistent = false;
  }
}

function store() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    persistent = true;
  } catch {
    persistent = false;
  }
}

function updateProgress(save = true) {
  const total = requirements().length;
  const count = state.checked.length;
  byId('bar').max = total;
  byId('bar').value = count;
  const progressText = count === total ? t('complete') : count + ' / ' + total;
  byId('bar').setAttribute('aria-valuetext', progressText);
  byId('count').textContent = progressText;
  byId('left').textContent = total - count;
  byId('bar').style.setProperty('--steps', total);
  byId('done').hidden = count !== total;
  openDoor(count / total, save);
  byId('profile-print').textContent = profileText();
  byId('reset').disabled = !count;
  updateFilter();
  if (save) refresh();
  state.lists[listKey()] = state.checked;
  if (save) store();
  byId('storage').textContent = t(persistent ? 'saved' : 'temporary');
}

function openDoor(share, celebrate) {
  const doorway = byId('doorway');
  const door = doorway.firstElementChild;
  if (!door) return;
  const before = Number(door.style.getPropertyValue('--open'));
  door.style.setProperty('--open', share);
  if (!celebrate || share < 1 || before === 1 || still.matches) return;
  const stars = document.createElement('span');
  stars.className = 'stars';
  for (let i = 0; i < 14; i++) {
    const star = document.createElement('i');
    star.style.cssText = `--turn:${i * 360 / 14}deg;--far:${i % 2 ? 1 : .7};--late:${i % 3 * 60}ms`;
    stars.append(star);
  }
  doorway.append(stars);
  setTimeout(() => stars.remove(), 1800);
}

function render() {
  const french = state.lang === 'fr';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = french ? 'ltr' : 'rtl';
  document.title = 'Daleel · ' + t('title');
  const language = byId('language');
  language.lang = french ? 'ary' : 'fr';
  language.querySelector('span').textContent = french ? 'الدارجة' : 'Français';
  document.querySelectorAll('[data-key]').forEach(node => {
    node.textContent = t(node.dataset.key);
  });
  document.body.dataset.guide = current || '';
  byId('directory').hidden = !!current;
  document.querySelector('.guide-nav').hidden = !current;
  document.querySelector('.search').hidden = !!current;
  byId('journeys').hidden = byId('unlock').hidden = !!current;
  renderPin();
  renderRelated();
  renderDraft();
  byId('doorway').hidden = !current;
  document.querySelector('.guide').hidden = !current;
  byId('other-title').hidden = !current;
  showLight();
  refreshConnection();
  if (!current) {
    renderDirectory();
    refresh();
    store();
    byId('storage').textContent = persistent ? '' : t('temporary');
    return;
  }
  if (byId('doorway').firstElementChild?.dataset.door !== current) {
    const { count, total } = progressOf(current);
    byId('doorway').innerHTML = Doors.door(current, count / total);
    ['', '-dark', '-light'].forEach((name, i) => document.body.style.setProperty('--tone' + name, Doors.tone(current)[i]));
  }
  showOther(byId('other-title'), guides[current].title);
  renderFacts();
  renderContacts();
  renderTool();
  renderReminder();
  const source = document.querySelector('.source a');
  source.href = guides[current].url;
  source.textContent = source.hostname.replace(/^www[.]/, '');
  document.querySelector('.primary').href = isPassport()
    ? 'https://www.passeport.ma/FormDemande/FormDemande' : guides[current].service || source.href;
  byId('options').hidden = !isPassport();
  byId('help').querySelector('a').hidden = !isPassport();
  byId('recovery').hidden = isPassport();
  byId('caution').hidden = isPassport();
  for (const [id, options] of [['kind', kinds], ['guardian', people]]) {
    byId(id).replaceChildren(...options.map(value => new Option(t(value), value)));
    byId(id).value = state[id];
  }
  const rows = requirements();
  state.checked = rows.map(([key]) => key).filter(key => state.checked.includes(key));
  byId('items').replaceChildren(...rows.map(([key, detail]) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = key;
    input.checked = state.checked.includes(key);
    input.onchange = () => {
      state.checked = input.checked ? [...state.checked, key] : state.checked.filter(item => item !== key);
      const moveFocus = pendingOnly && input.checked;
      updateProgress();
      if (moveFocus) {
        let next = label.nextElementSibling;
        while (next?.hidden) next = next.nextElementSibling;
        const first = byId('items').querySelector('label:not([hidden])');
        ((next || first)?.querySelector('input') || byId('all')).focus();
      }
    };
    const text = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = t(key);
    text.append(title, detail);
    label.append(input, text);
    label.insertAdjacentHTML('beforeend', `<svg aria-hidden="true"><use href="#i-${icons[key]}"/></svg>`);
    return label;
  }));
  refreshConnection();
  updateProgress();
}

function renderFacts() {
  const facts = guides[current].facts || [];
  byId('facts').hidden = !facts.length;
  byId('facts').replaceChildren(...facts.map(([name, value]) => {
    const fact = document.createElement('div');
    fact.innerHTML = '<dt></dt><dd></dd>';
    fact.children[0].textContent = local(name);
    fact.children[1].textContent = local(value);
    return fact;
  }));
}

// A calculator keeps what was entered when the language changes, and forgets it with the page.
const entered = {};
function renderTool() {
  const id = guides[current].tool;
  byId('tool').hidden = !id;
  if (!id) return;
  const { title, fields, answer, note } = tools[id];
  byId('tool').querySelector('.note').textContent = note ? local(note) : t('toolNote');
  const values = entered[id] ||= Object.fromEntries(Object.entries(fields).map(([name, [, choices]]) => [name, typeof choices === 'number' ? choices : Object.keys(choices)[0]]));
  const show = () => {
    const invalid = byId('fields').querySelector('input:invalid');
    if (invalid) {
      byId('sum').textContent = '—';
      const label = local(fields[invalid.name][0]);
      byId('sum-text').textContent = local([`${label} · Entrez une valeur entre ${invalid.min} et ${invalid.max}`,
        `${label} · دخل عدد ما بين ${invalid.min} و${invalid.max}`]) +
        (invalid.step === '1' ? local([' (entier)', ' (بلا فاصلة)']) : '');
      byId('share').hidden = true;
      return;
    }
    const { value, text, share } = answer(values);
    byId('sum').textContent = local(value);
    byId('sum-text').textContent = local(text);
    byId('share').hidden = share === undefined;
    byId('share').value = share ?? 0;
  };
  byId('tool').querySelector('legend').textContent = local(title);
  byId('fields').replaceChildren(...Object.entries(fields).map(([name, [label, choices, constraints]]) => {
    const row = document.createElement('label');
    const amount = typeof choices === 'number';
    row.innerHTML = amount ? '<span></span><input type="number" required min="0" max="999999999" step="0.01" inputmode="decimal" dir="ltr">'
      : '<span></span><span class="select"><select></select><svg aria-hidden="true"><use href="#i-chevron-down"/></svg></span>';
    row.firstChild.textContent = local(label);
    const field = row.querySelector('input, select');
    field.name = name;
    if (amount) Object.assign(field, constraints);
    else field.replaceChildren(...Object.entries(choices).map(([value, text]) => new Option(local(text), value)));
    field.value = values[name];
    field.oninput = () => {
      values[name] = amount && field.value !== '' ? field.valueAsNumber : field.value;
      show();
    };
    return row;
  }));
  show();
}

// Preserve the original date key. Only the second milestone needs a new storage slot.
const applications = [['Dépôt', 'دفع الملف'], ['Résultats', 'النتائج']];
const documentDates = [['Rendez-vous', 'الموعد'], ['Expiration', 'تاريخ السالية']];
const milestones = {
  passport: documentDates, cnie: documentDates, permis: documentDates, mineur: documentDates,
  concours: [applications[0], ['Épreuve', 'الامتحان']],
  postbac: applications, cpge: applications, cite: applications, bourse: applications, baclibre: applications
};
function datesFor(id) {
  return (milestones[id] || [copy.dateLabel]).flatMap((pair, index) => {
    const key = index ? id + '-next' : id;
    const date = state.dates[key];
    return date ? [{ id, key, date, label: local(pair), days: daysUntil(date) }] : [];
  });
}
function renderReminder() {
  const { deadline } = guides[current];
  const dates = datesFor(current);
  const labels = milestones[current] || [copy.dateLabel];
  byId('second-date').hidden = !milestones[current];
  byId('reminder').classList.toggle('two-dates', !!milestones[current]);
  for (const [index, pair] of labels.entries()) {
    const field = byId(index ? 'second-day' : 'day');
    const button = byId(index ? 'forget-second' : 'forget');
    field.value = state.dates[index ? current + '-next' : current] || '';
    field.labels[0].textContent = local(pair);
    button.hidden = !field.value;
    button.title = t('dateClear') + ' · ' + local(pair);
    button.setAttribute('aria-label', button.title);
  }
  byId('calendar').disabled = !dates.length;
  byId('countdown').textContent = dates.map(({ label, days, date }) =>
    (milestones[current] ? label + ' · ' : '') + local(distance(days)) + ' · ' + local(longDate(date))).join('\n');
  byId('suggest').hidden = !deadline || !!byId('day').value;
  if (deadline) byId('suggest').textContent = local(longDate(nextYearly(deadline)));
}

function keepDate(date, suffix = '') {
  refresh();
  state.dates[current + suffix] = isDate(date) ? date : '';
  store();
  renderReminder();
  byId('storage').textContent = t(persistent ? 'saved' : 'temporary');
}
for (const [input, clear, suffix] of [['day', 'forget', ''], ['second-day', 'forget-second', '-next']]) {
  byId(input).onchange = event => keepDate(event.target.value, suffix);
  byId(clear).onclick = () => {
    keepDate('', suffix);
    byId(input).focus();
  };
}
byId('suggest').onclick = () => {
  keepDate(nextYearly(guides[current].deadline));
  byId('calendar').focus();
};
function eventFor({ id, key, date, label }) {
  const { title, deadline, url, service } = guides[id];
  const yearly = !!deadline && date === nextYearly(deadline, date);
  const summary = 'Daleel · ' + local(title) + (milestones[id] ? ' · ' + label : '');
  return { id: key, date, title: summary, text: checklistText(id), url: service || url, yearly };
}
byId('calendar').onclick = () => {
  save(calendarFile(datesFor(current).map(eventFor)), 'text/calendar', `daleel-${current}.ics`);
};

function syncProgress(event) {
  if (!persistent || (event.key !== storageKey && event.key !== null)) return;
  if (event.key === null || event.newValue === null) Object.assign(state, { lists: {}, dates: {}, plan: [] });
  refresh();
  renderPin();
  if (byId('transfer').open && [...byId('transfer-list').querySelectorAll('input')].some(box => !state.plan.includes(box.value))) {
    byId('transfer').close();
  }
  if (byId('planner').open) {
    if (!choosing) showPlan();
    else {
      for (const input of byId('plan-items').querySelectorAll('input')) {
        input.disabled = state.plan.includes(input.value);
        if (input.disabled) input.checked = true;
        input.nextElementSibling.querySelector('small').textContent = input.disabled ? t('pinned') : local(guides[input.value].subtitle);
      }
      updateSelection();
    }
  }
  if (!current) return renderDirectory();
  renderReminder();
  const saved = state.lists[listKey()] || [];
  state.checked = requirements().map(([key]) => key).filter(key => saved.includes(key));
  byId('items').querySelectorAll('input').forEach(input => {
    input.checked = state.checked.includes(input.value);
  });
  updateProgress(false);
}
window.addEventListener('storage', syncProgress);
window.addEventListener('pageshow', event => {
  if (event.persisted) syncProgress({key: storageKey});
});
window.addEventListener('online', refreshConnection);
window.addEventListener('offline', refreshConnection);

for (const id of ['all', 'remaining']) {
  byId(id).onclick = () => {
    pendingOnly = id === 'remaining';
    updateFilter();
  };
}
for (const id of ['kind', 'guardian']) {
  byId(id).onchange = event => {
    pendingOnly = false;
    state[id] = event.target.value;
    const previous = state.lists[listKey()];
    state.checked = Array.isArray(previous) ? previous : [];
    render();
  };
}
byId('language').onclick = () => {
  state.lang = state.lang === 'fr' ? 'ary' : 'fr';
  render();
};
function showLight() {
  const night = document.documentElement.dataset.light === 'night';
  const label = t(night ? 'day' : 'night');
  byId('light').setAttribute('aria-label', label);
  byId('light').title = label;
  byId('light').querySelector('use').setAttribute('href', night ? '#i-sun' : '#i-moon');
  document.querySelector('meta[name=theme-color]').content = night ? '#0d162c' : '#ffffff';
}
byId('light').onclick = () => {
  const light = document.documentElement.dataset.light === 'night' ? 'day' : 'night';
  document.documentElement.dataset.light = light;
  try { localStorage.setItem('daleel.light', light); } catch { /* It lasts until the page is reloaded. */ }
  showLight();
};
byId('reset').onclick = () => {
  if (confirm(t('confirm'))) {
    state.checked = [];
    render();
    byId('all').focus();
  }
};
byId('print').onclick = () => window.print();
function checklistText(id = current) {
  const guide = guides[id];
  const checked = state.lists[listKey(id)] || [];
  const rows = requirements(id).map(([key, detail]) =>
    `${checked.includes(key) ? '[x]' : '[ ]'} ${t(key, id)} — ${detail}`
  );
  return [
    'Daleel · ' + t('title', id),
    t('subtitle', id),
    profileText(id),
    ...(guide.facts || []).map(([name, value]) => local(name) + ' : ' + local(value)),
    ...datesFor(id).map(({ label, date }) => label + ' · ' + local(longDate(date))),
    progressOf(id).count + ' / ' + rows.length,
    '', ...rows, '',
    t('notice', id),
    t('review', id),
    guide.url,
    ...(guide.service ? [guide.service] : [])
  ].join('\n');
}

function save(text, type, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
byId('download').onclick = () => save('\ufeff' + checklistText(), 'text/plain', `daleel-${state.lang}.txt`);

async function copyText(text, trigger) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      (trigger.closest('dialog') || document.body).append(field);
      try {
        field.select();
        if (!document.execCommand('copy')) throw new Error('Copy failed');
      } finally {
        field.remove();
        trigger.focus();
      }
    }
    return true;
  } catch {
    return false;
  }
}
byId('copy').onclick = async () => {
  const text = checklistText();
  const status = byId('copy').querySelector('span');
  clearTimeout(copyTimer);
  status.textContent = t(await copyText(text, byId('copy')) ? 'copied' : 'copyUnavailable');
  copyTimer = window.setTimeout(() => {
    status.textContent = t('copyLabel');
  }, 1800);
};
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Private browsing can disable the cache. The online guide remains usable.
  });
}

function renderContacts() {
  const contacts = guides[current].contacts || [];
  byId('contacts').hidden = !contacts.length;
  byId('contacts').querySelector('div').replaceChildren(...contacts.map(([label, number, source]) => {
    const row = document.createElement('div');
    row.innerHTML = '<a dir="ltr"></a><a target="_blank" rel="noopener noreferrer"></a>';
    row.firstChild.href = 'tel:' + number;
    row.firstChild.textContent = label + ' · ' + number.replace(/(..)(?=.)/g, '$1 ');
    row.lastChild.href = source;
    row.lastChild.textContent = t('source');
    return row;
  }));
}

initDraft();
initPlanner();
initKey();
initTransfer();
initCounter();
route();
