// Drafts live only in the form. Never include them in progress, print, calendar or folder exports.
const letters = {
  chikaya: {
    subject: ['Réclamation concernant un service public', 'شكاية بشأن خدمة عمومية'],
    facts: ['Administration, lieu, démarche et réponse reçue', 'الإدارة والبلاصة والمسطرة والجواب اللي توصلتي به']
  },
  consommateur: {
    subject: ['Réclamation relative à un achat', 'شكاية بشأن عملية شراء'],
    facts: ['Produit ou service, vendeur, problème et démarches déjà tentées', 'السلعة ولا الخدمة والبايع والمشكل وشنو جربتي']
  },
  telecom: {
    subject: ['Réclamation relative à ma ligne', 'شكاية بخصوص خط الاتصال'],
    facts: ['Offre, période, montant contesté ou détail des interruptions', 'العرض والفترة والمبلغ اللي كتعترض عليه ولا تفاصيل الانقطاعات']
  },
  mediation: {
    subject: ['Réclamation concernant une opération bancaire', 'شكاية بشأن عملية بنكية'],
    facts: ['Type d’opération, montant et erreur constatée, sans numéro de compte', 'نوع العملية والمبلغ والخطأ، بلا رقم الحساب']
  },
  assurance: {
    subject: ['Réclamation concernant mon dossier d’assurance', 'شكاية بشأن ملف التأمين'],
    facts: ['Sinistre, échanges avec l’assureur et point de désaccord', 'الحادث والمراسلات مع شركة التأمين وفين كاين الخلاف']
  },
  cndp: {
    subject: ['Demande relative au traitement de mes données personnelles', 'طلب بشأن معالجة معطياتي الشخصية'],
    facts: ['Organisme, utilisation constatée et démarches déjà entreprises', 'الجهة وكيفاش تستعملات المعلومات وشنو درتي لحد الآن']
  }
};
Object.assign(general, {
  draft: ['Préparer mon courrier', 'وجد الشكاية ديالك'],
  privacy: ['Brouillon local, effacé en quittant ce guide. Évitez les noms, numéros de compte, pièces d’identité et codes secrets. Ajoutez vos coordonnées dans le canal officiel.', 'هاد المسودة كتمسح ملي كتخرج من الدليل. ما تكتبش السميات ولا أرقام الحسابات ولا البطائق ولا الأكواد. زيد معلومات التواصل فالقناة الرسمية.'],
  draftLang: ['Langue du modèle', 'لغة النموذج'],
  draftDate: ['Date des faits (facultatif)', 'النهار اللي وقع فيه المشكل (اختياري)'],
  draftFacts: ['Que s’est-il passé ?', 'شنو وقع؟'],
  draftGoal: ['Quelle solution demandez-vous ?', 'شنو الحل اللي باغي؟'],
  preview: ['Aperçu du courrier', 'معاينة الرسالة'],
  previewNote: ['Relisez et complétez les éléments entre crochets. Le texte saisi reste dans sa langue. Rien ne sera envoyé.', 'راجع اللي بين المعقوفات وكملو. داكشي اللي كتبتي كيبقى بلغتو. ما غيتصيفط والو.'],
  copyDraft: ['Copier le courrier', 'نسخ الرسالة'],
  draftSaved: ['Courrier copié', 'تنسخات الرسالة'],
  clearDraft: ['Effacer le texte', 'مسح النص'],
  confirmDraft: ['Effacer les informations de ce courrier ?', 'واش بغيتي تمسح المعلومات ديال الرسالة؟']
});

function draftText() {
  const ar = byId('draft-lang').value === 'ar';
  const facts = byId('draft-facts').value.trim();
  const goal = byId('draft-goal').value.trim();
  const date = byId('draft-date').value.split('-').reverse().join('/');
  const subject = letters[current].subject;
  const intro = date ? (ar ? 'بتاريخ ' + date + '، ' : 'Le ' + date + ', ') : '';
  return (ar ? [
    'إلى السيد(ة) المسؤول(ة) عن [الجهة المعنية]', 'الموضوع ' + subject[1],
    'تحية طيبة وبعد،', intro + (facts || '[وصف الوقائع والإجراءات السابقة]'),
    'ألتمس منكم دراسة طلبي واتخاذ الإجراء التالي', goal || '[الإجراء المطلوب]',
    'أرجو إبلاغي بمآل هذا الطلب. وتفضلوا بقبول فائق الاحترام والتقدير.', '[الاسم ووسيلة التواصل]'
  ] : [
    'À l’attention de [service concerné]', 'Objet — ' + subject[0],
    'Madame, Monsieur,', intro + (facts || '[Décrivez les faits et les démarches déjà entreprises.]'),
    'Je vous remercie d’examiner ma demande.', goal || '[Précisez la solution souhaitée.]',
    'Je reste à votre disposition pour tout justificatif utile et vous remercie de me communiquer les suites données à ce courrier.',
    'Cordialement,', '[Nom et coordonnées]'
  ]).join('\n\n');
}

function renderDraft() {
  const writer = byId('writer');
  writer.hidden = !Object.hasOwn(letters, current);
  if (writer.dataset.id !== current) {
    writer.dataset.id = current || '';
    writer.open = false;
    byId('draft-form').reset();
    byId('draft-lang').value = state.lang === 'fr' ? 'fr' : 'ar';
    byId('draft-output').textContent = '';
  }
  if (writer.hidden) return;
  byId('draft-facts').placeholder = local(letters[current].facts);
  refreshDraft();
}
function refreshDraft() {
  const output = byId('draft-output');
  output.lang = byId('draft-lang').value;
  output.dir = output.lang === 'ar' ? 'rtl' : 'ltr';
  output.textContent = draftText();
  byId('draft-status').textContent = '';
}
function initDraft() {
  byId('draft-form').onsubmit = event => event.preventDefault();
  byId('draft-form').oninput = refreshDraft;
  byId('draft-copy').onclick = async () => {
    const id = current;
    const ok = await copyText(draftText(), byId('draft-copy'));
    if (current === id) byId('draft-status').textContent = t(ok ? 'draftSaved' : 'copyUnavailable');
  };
  byId('draft-file').onclick = () => save('\ufeff' + draftText(), 'text/plain', `daleel-${current}-${byId('draft-lang').value}.txt`);
  byId('draft-clear').onclick = () => {
    if (!confirm(t('confirmDraft'))) return;
    for (const id of ['draft-date', 'draft-facts', 'draft-goal']) byId(id).value = '';
    refreshDraft();
    byId('draft-facts').focus();
  };
}
