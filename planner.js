// Ordered suggestions, never a claim that all these procedures are compulsory.
const journeys = [
  {
    id: 'studies', icon: 'school', title: ['Après le bac', 'من بعد الباك'],
    hint: ['Selon votre formation, préparez aussi la bourse, le logement et les repas.', 'على حساب التكوين ديالك، وجد حتى المنحة والسكن والمطعم.'],
    guides: ['postbac', 'cpge', 'formation', 'bourse', 'cite', 'restaurant']
  },
  {
    id: 'social', icon: 'users-round', title: ['Aide sociale', 'الدعم الاجتماعي'],
    hint: ['Un identifiant par personne, une inscription par foyer, puis la demande d’aide.', 'معرّف لكل واحد، تسجيل واحد للأسرة، ومن بعد طلب الدعم.'],
    guides: ['rnp', 'rsu', 'aides']
  },
  {
    id: 'car', icon: 'car', title: ['Achat auto', 'شرا طوموبيل'],
    hint: ['Pour une voiture d’occasion, commencez par la mutation puis vérifiez la taxe annuelle.', 'إلا شريتي طوموبيل مستعملة، بدا بتحويل الملكية ومن بعد شوف الضريبة السنوية.'],
    guides: ['mutation', 'vignette']
  },
  {
    id: 'travel', icon: 'plane', title: ['Voyage à l’étranger', 'السفر للخارج'],
    hint: ['Vérifiez vos papiers et votre départ. Le guide passeport concerne les adultes qui déposent au Maroc.', 'راجع الأوراق ووقت السفر. دليل الباسبور خاص بالكبار اللي غيدفعو الطلب فالمغرب.'],
    guides: ['cnie', 'timbre', 'passport', 'mineur', 'vol', 'consulat']
  },
  {
    id: 'company', icon: 'building-2', title: ['Créer une société', 'تأسيس شركة'],
    hint: ['Explorez les noms existants avant de réserver le vôtre. Ces deux guides couvrent le choix du nom.', 'قلب على السميات الموجودة قبل ما تحجز ديالك. هاد الدليلين خاصين باختيار الاسم.'],
    guides: ['entreprise', 'nom']
  },
  {
    id: 'home', icon: 'house', title: ['Achat immobilier', 'شرا دار'],
    hint: ['Consultez les critères de l’aide au logement et les démarches de la conservation foncière.', 'شوف شروط دعم السكن ومساطر المحافظة العقارية.'],
    guides: ['logement', 'propriete', 'cadastre', 'mohafadati']
  },
  {
    id: 'lost', icon: 'wallet', title: ['Portefeuille perdu', 'ضاع ليا البزطام'],
    hint: ['Commencez par bloquer la carte bancaire si elle a disparu. Sélectionnez uniquement ce que vous avez perdu.', 'إلا ضاعت البطاقة البنكية وقفها دابا. اختار غير الحوايج اللي ضاعو ليك.'],
    guides: ['opposition', 'perte', 'permis', 'sim']
  },
  {
    id: 'jobs', icon: 'file-check', title: ['Concours public', 'مباراة توظيف'],
    hint: ['L’avis de concours fixe les pièces à fournir. Gardez les documents demandés et notez séparément le dépôt et l’épreuve.', 'الإعلان ديال المباراة كيحدد الوثائق. خلي غير المطلوب وقيد آخر أجل للدفع وتاريخ الامتحان كل واحد بوحدو.'],
    guides: ['concours', 'cnie', 'casier', 'naissance']
  }
];
const alsoUseful = {
  passport: ['timbre', 'mineur'], mineur: ['naissance', 'timbre', 'passport'], cnie: ['perte', 'eid'],
  opposition: ['mediation'], eid: ['cnie', 'perte'], baclibre: ['eid', 'massar'],
  telecom: ['consommateur', 'portabilite'], portabilite: ['telecom'], sim: ['telecom', 'eblagh'],
  eblagh: ['cndp', 'consommateur'], cndp: ['eblagh', 'telecom'], jawaz: ['autoroute'],
  concours: ['casier', 'cnie'], bourse: ['rnp', 'rsu'], massar: ['postbac', 'formation'],
  nationalite: ['naissance', 'apostille'], apostille: ['naissance', 'casier'],
  consommateur: ['entreprise', 'chikaya'], chikaya: ['consommateur'],
  autoroute: ['jawaz', 'permis', 'vignette'], permis: ['eid', 'infractions', 'mutation'],
  infractions: ['permis'], autoentrepreneur: ['entreprise'], train: ['vol', 'autoroute']
};
const planOf = record => Array.isArray(record?.plan)
  ? [...new Set(record.plan.filter(id => typeof id === 'string' && Object.hasOwn(guides, id)))] : [];

function renderJourneys() {
  byId('paths').replaceChildren(...journeys.map(path => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.path = path.id;
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = `<svg aria-hidden="true"><use href="#i-${path.icon}"/></svg><span></span><svg aria-hidden="true"><use href="#i-arrow"/></svg>`;
    button.querySelector('span').textContent = local(path.title);
    button.onclick = () => showPlan(path);
    return button;
  }));
  byId('expand').setAttribute('aria-label', t('journeys'));
}
function renderRelated() {
  const suggestions = journeys.filter(path => path.guides.includes(current)).flatMap(path => path.guides);
  const ids = [...new Set([...(alsoUseful[current] || []), ...suggestions])].filter(id => id !== current);
  byId('related').hidden = !ids.length;
  byId('related').querySelector('div').replaceChildren(...ids.slice(0, 4).map(id => {
    const link = document.createElement('a');
    link.href = '#' + id;
    link.textContent = local(guides[id].title);
    return link;
  }));
}
function renderPin() {
  const pinned = state.plan.includes(current);
  byId('pin').setAttribute('aria-pressed', String(pinned));
  byId('pin').title = t(pinned ? 'remove' : 'pin');
  byId('pin').setAttribute('aria-label', byId('pin').title);
  byId('pin').querySelector('span').textContent = t(pinned ? 'pinned' : 'pin');
  byId('size').textContent = state.plan.length;
  byId('size').hidden = !state.plan.length;
  byId('folder').title = t('folder');
  byId('emergency').title = t('emergency');
  byId('emergency').setAttribute('aria-label', t('emergency'));
}
function changePlan(add, remove) {
  refresh();
  state.plan = [...new Set([...state.plan, ...add])].filter(id => id !== remove);
  store();
  renderPin();
  byId('storage').textContent = t(persistent ? 'saved' : 'temporary');
}

let choosing = null;
function showPlan(path = null) {
  refresh();
  choosing = path;
  const modal = byId('planner');
  byId('close').setAttribute('aria-label', t('close'));
  byId('plan-title').textContent = path ? local(path.title) : t('folder');
  byId('plan-hint').textContent = path ? local(path.hint) + ' ' + t('pick') : t(state.plan.length ? 'planHint' : 'planEmpty');
  byId('plan-note').textContent = t(persistent ? 'saved' : 'temporary');
  byId('plan-summary').hidden = !!path || !state.plan.length;
  byId('add-plan').hidden = !path;
  byId('send-plan').hidden = byId('export-plan').hidden = !!path || !state.plan.length;
  byId('export-dates').hidden = !!path || !state.plan.some(id => datesFor(id).length);
  byId('browse').hidden = !!path;
  byId('clear-device').hidden = !!path || (!state.plan.length && !Object.values(state.dates).some(Boolean)
    && !Object.values(state.lists).some(list => list.length));
  const items = byId('plan-items');
  if (path) {
    items.replaceChildren(...path.guides.map(id => {
      const label = document.createElement('label');
      label.innerHTML = '<input type="checkbox"><span><strong></strong><small></small></span>';
      const input = label.firstChild;
      input.value = id;
      input.checked = true;
      input.disabled = state.plan.includes(id);
      input.onchange = updateSelection;
      label.querySelector('strong').textContent = local(guides[id].title);
      label.querySelector('small').textContent = input.disabled ? t('pinned') : local(guides[id].subtitle);
      return label;
    }));
    updateSelection();
  } else {
    let done = 0, steps = 0;
    items.replaceChildren(...state.plan.map(id => {
      const { count, total } = progressOf(id);
      done += count;
      steps += total;
      const checked = state.lists[listKey(id)] || [];
      const next = requirements(id).find(([key]) => !checked.includes(key));
      const row = document.createElement('div');
      row.innerHTML = '<a><b dir="ltr"></b><span><strong></strong><small></small></span></a><button type="button"><svg aria-hidden="true"><use href="#i-x"/></svg></button>';
      const link = row.firstChild;
      link.href = '#' + id;
      link.onclick = () => {
        modal.close();
        if (current === id) byId('list-title').scrollIntoView({ block: 'center' });
      };
      link.firstChild.textContent = count + '/' + total;
      link.querySelector('strong').textContent = local(guides[id].title);
      link.querySelector('small').textContent = next ? t(next[0], id) : t('complete');
      for (const reminder of datesFor(id)) {
        const date = document.createElement('time');
        date.dateTime = reminder.date;
        date.textContent = reminder.label + ' · ' + local(longDate(date.dateTime)) + ' · ' + local(distance(daysUntil(date.dateTime)));
        link.lastChild.append(date);
      }
      const remove = row.lastChild;
      remove.title = t('remove') + ' · ' + local(guides[id].title);
      remove.setAttribute('aria-label', remove.title);
      remove.onclick = () => {
        const index = state.plan.indexOf(id);
        changePlan([], id);
        showPlan();
        (items.children[Math.min(index, items.children.length - 1)]?.lastChild || byId('browse')).focus();
      };
      return row;
    }));
    byId('plan-summary').querySelector('strong').textContent = done + ' / ' + steps;
    byId('plan-summary').querySelector('span').textContent = t('progress');
    byId('plan-summary').querySelector('progress').value = steps ? done / steps : 0;
  }
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  byId('plan-title').focus({ preventScroll: true });
}
function selection() {
  return Array.from(byId('plan-items').querySelectorAll('input:checked:enabled'), input => input.value);
}
function updateSelection() {
  const count = selection().length;
  byId('add-plan').disabled = !count && !state.plan.length;
  byId('add-plan').textContent = count || !state.plan.length ? t('include') + ' (' + count + ')' : t('noNew');
}
function initPlanner() {
  const modal = byId('planner');
  byId('clear-device').onclick = () => {
    if (!confirm(t('clearConfirm'))) return;
    Object.assign(state, { plan: [], checked: [], lists: {}, dates: {} });
    store();
    modal.close();
    render();
  };
  byId('close').onclick = () => modal.close();
  modal.onclose = () => {
    if (modal.open) return;
    choosing = null;
    byId('plan-items').replaceChildren();
  };
  byId('folder').onclick = () => showPlan();
  byId('add-plan').onclick = () => {
    changePlan(selection());
    showPlan();
  };
  byId('pin').onclick = () => changePlan(state.plan.includes(current) ? [] : [current], state.plan.includes(current) ? current : null);
  byId('export-plan').onclick = () => {
    const text = state.plan.map(id => checklistText(id)).join('\n\n────────────\n\n');
    save('\ufeff' + text, 'text/plain', `daleel-dossier-${state.lang}.txt`);
  };
  byId('export-dates').onclick = () => {
    const dates = state.plan.flatMap(datesFor).sort((a, b) => a.date.localeCompare(b.date));
    if (dates.length) save(calendarFile(dates.map(eventFor)), 'text/calendar', 'daleel-dossier.ics');
  };
  byId('expand').onclick = () => {
    const expanded = byId('expand').getAttribute('aria-expanded') !== 'true';
    byId('expand').setAttribute('aria-expanded', String(expanded));
  };
  byId('browse').onclick = () => {
    modal.close();
    byId('expand').setAttribute('aria-expanded', 'true');
    focusDirectory('paths');
  };
  byId('emergency').onclick = () => focusDirectory('numbers-title');
}
function focusDirectory(id) {
  const reveal = () => {
    const target = byId(id);
    (target.querySelector('button') || target).focus({ preventScroll: true });
    target.scrollIntoView({ block: 'center' });
  };
  if (!current) return reveal();
  afterHome = reveal;
  location.hash = '';
}
