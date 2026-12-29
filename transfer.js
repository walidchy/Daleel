// This is a public, append-only codebook. Never reuse a character or derive
// its meaning from directory order. The link contains only the ordered IDs.
const guideAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const guideBook = [
  'passport', 'cnie', 'naissance', 'casier', 'consulat', 'permis', 'vignette', 'train',
  'postbac', 'bourse', 'formation', 'concours', 'autoentrepreneur', 'aides', 'logement', 'chikaya',
  'rnp', 'rsu', 'cite', 'restaurant', 'massar', 'mutation', 'infractions', 'autoroute', 'vol',
  'apostille', 'nationalite', 'mahakim', 'propriete', 'consommateur', 'entreprise', 'nom',
  'opposition', 'perte', 'sim', 'mediation', 'assurance', 'mawiidi', 'telecom', 'portabilite',
  'eblagh', 'cndp', 'eid', 'timbre', 'mineur', 'cpge', 'baclibre', 'jawaz', 'cadastre', 'mohafadati'
];
const listPrefix = 'liste1=';
function folderLink(ids) {
  const base = location.protocol === 'file:' ? document.querySelector('link[rel=canonical]').href
    : location.origin + location.pathname;
  return base + '#' + listPrefix + ids.map(id => guideAlphabet[guideBook.indexOf(id)]).join('');
}
function readLink(slug) {
  if (!slug.startsWith(listPrefix)) return null;
  const payload = slug.slice(listPrefix.length);
  if (!payload || payload.length > guideBook.length) return null;
  const ids = Array.from(payload, char => guideBook[guideAlphabet.indexOf(char)]);
  if (ids.some(id => !id || !Object.hasOwn(guides, id)) || new Set(ids).size !== ids.length) return null;
  return {
    title: ['Guides partagés', 'أدلة تصيفطات ليك'],
    hint: ['Vérifiez les guides reçus. Votre dossier reste intact tant que vous ne validez pas.', 'شوف الأدلة اللي توصلتي بها. ملفك ما كيتبدلش حتى تأكد.'],
    guides: ids
  };
}

Object.assign(general, {
  sendPlan: ['Partager les guides', 'نشارك الأدلة'],
  shareIntro: ['Toute personne avec ce lien verra les guides sélectionnés. Les dates, les cases cochées et les brouillons restent ici.', 'أي واحد عندو الرابط غيشوف الأدلة اللي ختاريتي. المواعيد والعلامات والمسودات كيبقاو هنا.'],
  shareSelection: ['Guides à partager', 'الأدلة اللي غنشارك'],
  scanPlan: ['Scannez pour ouvrir la sélection sur un autre appareil.', 'سكاني الكود باش تحل الاختيارات فجهاز آخر.'],
  linkLabel: ['Lien vers les guides', 'رابط الأدلة'],
  linkCopy: ['Copier le lien', 'ننسخ الرابط'],
  linkDone: ['Lien copié', 'تنسخ الرابط'],
  linkManual: ['Sélectionnez le lien pour le copier.', 'حدد الرابط باش تنسخو.'],
  shareFile: ['Enregistrer le QR', 'نحفظ الكود'],
  shareNative: ['Envoyer', 'نصيفط'],
  shareEmpty: ['Sélectionnez au moins un guide.', 'اختار دليل واحد على الأقل.']
});

function renderCode(canvas, value) {
  const qr = qrcode(0, 'M');
  qr.addData(value, 'Byte');
  qr.make();
  const size = qr.getModuleCount();
  const scale = 12;
  canvas.width = canvas.height = (size + 8) * scale;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#081c40';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (qr.isDark(y, x)) ctx.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
    }
  }
}

function initTransfer() {
  const modal = byId('transfer');
  const list = byId('transfer-list');
  const input = byId('transfer-link');
  const canvas = byId('transfer-code');
  const status = byId('transfer-status');
  function updateLink() {
    const ids = Array.from(list.querySelectorAll(':checked'), box => box.value);
    byId('transfer-count').textContent = ' · ' + ids.length;
    byId('transfer-output').hidden = !ids.length;
    status.textContent = ids.length ? '' : t('shareEmpty');
    input.value = ids.length ? folderLink(ids) : '';
    canvas.width = 0;
    if (!ids.length) return;
    try {
      renderCode(canvas, input.value);
    } catch {
      // Very long host paths and browsers without canvas can still copy a link.
      canvas.width = 0;
    }
    canvas.hidden = byId('transfer-save').hidden = byId('transfer-scan').hidden = !canvas.width;
  }
  byId('send-plan').onclick = () => {
    byId('transfer-close').setAttribute('aria-label', t('close'));
    input.setAttribute('aria-label', t('linkLabel'));
    byId('transfer-native').hidden = !navigator.share;
    byId('transfer-selection').open = false;
    list.replaceChildren(...state.plan.map(id => {
      const label = document.createElement('label');
      label.innerHTML = '<input type="checkbox" checked><span></span>';
      label.firstChild.value = id;
      label.lastChild.textContent = local(guides[id].title);
      return label;
    }));
    updateLink();
    modal.showModal();
    modal.scrollTop = 0;
    byId('transfer-title').focus({ preventScroll: true });
  };
  byId('transfer-close').onclick = () => modal.close();
  modal.onclose = () => {
    if (modal.open) return;
    list.replaceChildren();
    input.value = '';
    canvas.width = 0;
  };
  list.onchange = updateLink;
  input.onclick = () => input.select();
  byId('transfer-save').onclick = () => {
    const a = document.createElement('a');
    a.download = 'daleel-qr.png';
    a.href = canvas.toDataURL();
    a.click();
  };
  byId('transfer-copy').onclick = async event => {
    const link = input.value;
    const copied = await copyText(link, event.currentTarget);
    if (!modal.open || input.value !== link) return;
    status.textContent = t(copied ? 'linkDone' : 'linkManual');
    if (!copied) input.select();
  };
  byId('transfer-native').onclick = async () => {
    try {
      await navigator.share({ title: 'Daleel · دليل', url: input.value });
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = t('linkManual');
    }
  };
}
