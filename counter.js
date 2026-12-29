// Ready-to-show questions. Both languages appear together even when the
// interface is switched. Nothing from a visitor's checklist is interpolated.
const requests = {
  passport: ['Où puis-je déposer ma demande de passeport ?', 'فين نقدر ندفع طلب الباسبور ديالي؟'],
  cnie: ['À quel guichet puis-je faire ma carte nationale ?', 'فأي شباك نقدر نصايب البطاقة الوطنية؟'],
  naissance: ['Comment obtenir une copie de mon acte de naissance ?', 'كيفاش ناخد نسخة من عقد الازدياد ديالي؟'],
  casier: ['Comment demander un extrait de mon casier judiciaire ?', 'كيفاش نطلب نسخة من السجل العدلي ديالي؟'],
  consulat: ['Comment prendre rendez-vous avec le consulat ?', 'كيفاش ناخد موعد مع القنصلية؟'],
  permis: ['Où demander le renouvellement ou un duplicata de mon permis ?', 'فين نطلب تجديد البيرمي ولا نظير منو؟'],
  vignette: ['Comment retrouver mon attestation de paiement de la vignette ?', 'كيفاش نلقى وصل الأداء ديال لافينييت؟'],
  train: ['Pouvez-vous m’indiquer le quai et l’heure de départ de mon train ?', 'ممكن تورّيني الرصيف ووقت انطلاق التران ديالي؟'],
  postbac: ['Comment vérifier si ma candidature après le bac a été enregistrée ?', 'كيفاش نتأكد واش تسجل الترشيح ديالي من بعد الباك؟'],
  bourse: ['Où puis-je suivre ma demande de bourse ?', 'فين نقدر نتبع طلب المنحة ديالي؟'],
  formation: ['Quelles filières de formation sont encore ouvertes aux inscriptions ?', 'شنو هي الشعب ديال التكوين اللي باقي فيهم التسجيل مفتوح؟'],
  concours: ['Où trouver l’avis du concours et la liste des pièces demandées ?', 'فين نلقى إعلان المباراة ولائحة الوثائق المطلوبة؟'],
  autoentrepreneur: ['Comment m’inscrire comme auto-entrepreneur ?', 'كيفاش نتسجل كمقاول ذاتي؟'],
  aides: ['Comment suivre ma demande d’aide sociale directe ?', 'كيفاش نتبع طلب الدعم الاجتماعي المباشر ديالي؟'],
  logement: ['Où vérifier les conditions de l’aide au logement ?', 'فين نقدر نشوف شروط دعم السكن؟'],
  chikaya: ['Où déposer ma réclamation concernant un service public ?', 'فين ندفع شكاية على مرفق عمومي؟'],
  rnp: ['Comment obtenir mon identifiant civil et social ?', 'كيفاش ناخد المعرّف المدني والاجتماعي ديالي؟'],
  rsu: ['Comment inscrire mon foyer au registre social unifié ?', 'كيفاش نسجل الأسرة ديالي فالسجل الاجتماعي الموحد؟'],
  cite: ['Comment suivre ma demande de chambre en cité universitaire ?', 'كيفاش نتبع الطلب ديالي للسكن فالحي الجامعي؟'],
  restaurant: ['Où obtenir la carte du restaurant universitaire ?', 'فين ناخد بطاقة المطعم الجامعي؟'],
  massar: ['Comment retrouver l’accès à mon compte Massar ?', 'كيفاش نرجع ندخل للحساب ديالي فمسار؟'],
  mutation: ['Où faire le changement de propriétaire sur la carte grise ?', 'فين نقدر نبدل اسم المالك فالورقة الرمادية؟'],
  infractions: ['Comment consulter mes infractions et mon solde de points ?', 'كيفاش نشوف المخالفات وشحال بقا ليا من نقطة؟'],
  autoroute: ['Où consulter le prix du péage pour mon trajet ?', 'فين نلقى الثمن ديال الأوطوروت للمسار ديالي؟'],
  vol: ['Pouvez-vous confirmer l’heure et le terminal de mon vol ?', 'ممكن تأكد ليا الوقت والمحطة ديال الرحلة ديالي؟'],
  apostille: ['Où demander une apostille pour ce document ?', 'فين نطلب الأبوستيل لهاد الوثيقة؟'],
  nationalite: ['Comment obtenir un certificat de nationalité marocaine ?', 'كيفاش ناخد شهادة الجنسية المغربية؟'],
  mahakim: ['Comment retrouver la date de ma prochaine audience ?', 'كيفاش نعرف تاريخ الجلسة الجاية ديالي؟'],
  propriete: ['Où demander un certificat de propriété ?', 'فين نطلب شهادة الملكية؟'],
  consommateur: ['Où déposer une réclamation à propos de mon achat ?', 'فين ندفع شكاية على شي حاجة شريتها؟'],
  entreprise: ['Comment consulter les informations officielles sur une entreprise ?', 'كيفاش نشوف المعلومات الرسمية ديال شي شركة؟'],
  nom: ['Comment vérifier et réserver un nom commercial ?', 'كيفاش نتأكد من اسم تجاري ونحجزو؟'],
  opposition: ['Je souhaite bloquer ma carte bancaire immédiatement. Pouvez-vous m’aider ?', 'بغيت نوقف البطاقة البنكية ديالي دابا. ممكن تعاوني؟'],
  perte: ['Où signaler la disparition de ma carte nationale et demander son remplacement ?', 'فين نصرح بضياع البطاقة الوطنية ونطلب وحدة عوضها؟'],
  sim: ['Comment suspendre ma ligne et récupérer mon numéro sur une nouvelle SIM ?', 'كيفاش نوقف الخط ديالي ونرجع النمرة فشريحة جديدة؟'],
  mediation: ['Où déposer une réclamation auprès de ma banque ?', 'فين ندفع شكاية عند البنك ديالي؟'],
  assurance: ['Comment suivre ma réclamation auprès de l’assurance ?', 'كيفاش نتبع الشكاية ديالي عند شركة التأمين؟'],
  mawiidi: ['Pouvez-vous m’aider à vérifier mon rendez-vous à l’hôpital ?', 'ممكن تعاوني نتأكد من الموعد ديالي فالسبيطار؟'],
  telecom: ['Où signaler un problème de facture ou de connexion ?', 'فين نبلغ على مشكل فالفاتورة ولا فالكونيكسيون؟'],
  portabilite: ['Comment changer d’opérateur en gardant mon numéro ?', 'كيفاش نبدل شركة الاتصال ونخلي نفس النمرة؟'],
  eblagh: ['Comment signaler une arnaque ou un contenu illicite en ligne ?', 'كيفاش نبلغ على النصب ولا شي محتوى مخالف للقانون فالإنترنت؟'],
  cndp: ['À qui demander la correction de mes données personnelles ?', 'من عند من نطلب تصحيح المعطيات الشخصية ديالي؟'],
  eid: ['Comment activer mon identité numérique sur mon téléphone ?', 'كيفاش نفعّل الهوية الرقمية ديالي فالتلفون؟'],
  timbre: ['Comment récupérer le code de mon timbre de passeport ?', 'كيفاش نرجع كود التمبر ديال الباسبور؟'],
  mineur: ['Quelles pièces faut-il pour le premier passeport de cet enfant ?', 'شنو خاص من وثائق لأول باسبور ديال هاد الطفل؟'],
  cpge: ['Où suivre ma candidature aux classes préparatoires ?', 'فين نتبع الترشيح ديالي للأقسام التحضيرية؟'],
  baclibre: ['Comment confirmer mon inscription au bac libre ?', 'كيفاش نتأكد من التسجيل ديالي فالباك الحر؟'],
  jawaz: ['Où puis-je recharger mon pass Jawaz ?', 'فين نقدر نعمر جواز ديالي؟'],
  cadastre: ['Comment commander le plan cadastral de mon terrain ?', 'كيفاش نطلب التصميم العقاري ديال الأرض ديالي؟'],
  mohafadati: ['Comment activer les alertes Mohafadati sur mon titre foncier ?', 'كيفاش نفعّل تنبيهات محافظتي على الرسم العقاري ديالي؟']
};
const followUps = [
  [['Pièces', 'الوثائق'], ['Pouvez-vous écrire la liste des documents qui me manquent ?', 'ممكن تكتب ليا لائحة الوثائق اللي ناقصاني؟']],
  [['Originaux', 'الأصل'], ['Faut-il présenter les originaux ou des copies suffisent-elles ?', 'واش خاصني نجيب الوثائق الأصلية ولا كافيين النسخ؟']],
  [['Frais', 'المصاريف'], ['Quel est le montant à payer et où puis-je le régler ?', 'شحال خاصني نخلص وفين نقدر نخلص؟']],
  [['Reçu', 'الوصل'], ['Puis-je avoir un reçu ou un numéro de suivi, s’il vous plaît ?', 'ممكن تعطيني الوصل ولا رقم التتبع، عافاك؟']],
  [['Retour', 'الرجوع'], ['Quand dois-je revenir et faut-il prendre rendez-vous ?', 'فوقاش خاصني نرجع وواش ضروري ناخد موعد؟']],
  [['Aide écrite', 'كتب ليا'], ['Je préfère communiquer par écrit. Pouvez-vous me noter la réponse, s’il vous plaît ?', 'كنفضل نتواصل بالكتابة. ممكن تكتب ليا الجواب، عافاك؟']]
];
Object.assign(general, {
  counterLabel: ['Au guichet', 'فالشباك'],
  counterAsk: ['Ma demande', 'الطلب ديالي'],
  counterImage: ['Enregistrer l’image', 'نحفظ الصورة'],
  counterCopy: ['Copier la question', 'ننسخ السؤال'],
  counterDone: ['Question copiée', 'تنسخ السؤال'],
  counterError: ['Copiez le texte directement ou faites une capture d’écran.', 'نسخ النص مباشرة ولا خذ لقطة للشاشة.']
});

// Draw only the public guide title and selected question. Size to real glyph
// measurements to preserve Arabic joining and allow for fallback fonts.
async function exportCounter(slug, pair) {
  await document.fonts.ready;
  const card = document.createElement('canvas');
  card.width = 1080;
  const ctx = card.getContext('2d');
  const headings = guides[slug].title;
  const parts = [];
  let y = 72;
  function lines(text, rtl, size, weight, color) {
    const font = weight + ' ' + size + 'px Readex, sans-serif';
    ctx.font = font;
    ctx.direction = rtl ? 'rtl' : 'ltr';
    let line = '';
    for (const word of text.split(' ')) {
      const extension = line ? line + ' ' + word : word;
      if (ctx.measureText(extension).width > 920 && line) {
        parts.push({ text:line, y, font, rtl, color });
        line = word;
        y += size * 1.55;
      } else line = extension;
    }
    parts.push({ text:line, y, font, rtl, color });
    y += size * 1.55;
  }
  lines('Daleel  ·  دليل', false, 40, 650, '#2157bc');
  y += 68;
  lines(headings[1], true, 36, 550, '#2157bc');
  y += 20;
  lines(pair[1], true, 62, 550, '#102347');
  y += 45;
  const rule = y;
  y += 65;
  lines(headings[0], false, 36, 550, '#2157bc');
  y += 20;
  lines(pair[0], false, 55, 550, '#102347');
  card.height = Math.ceil(y + 70);
  ctx.fillStyle = '#f4f7ff';
  ctx.fillRect(0, 0, card.width, card.height);
  ctx.fillStyle = '#1b4fae';
  ctx.fillRect(0, 0, card.width, 20);
  ctx.fillStyle = '#ffb52e';
  ctx.fillRect(80, rule, 920, 5);
  ctx.textBaseline = 'top';
  for (const { text, y, font, rtl, color } of parts) {
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'start';
    ctx.fillText(text, rtl ? 1000 : 80, y, 920);
  }
  const link = document.createElement('a');
  link.download = 'daleel-' + slug + '-guichet.png';
  link.href = card.toDataURL();
  link.click();
}

function initCounter() {
  const modal = byId('counter');
  const choices = byId('phrases');
  const status = byId('counter-status');
  let selected;
  function select(pair, button) {
    selected = pair;
    for (const item of choices.children) item.setAttribute('aria-pressed', String(button === item));
    byId('phrase-fr').textContent = pair[0];
    byId('phrase-ary').textContent = pair[1];
    status.textContent = '';
    modal.scrollTop = 0;
  }
  byId('show-counter').onclick = () => {
    byId('counter-close').setAttribute('aria-label', t('close'));
    byId('counter-title').textContent = local(guides[current].title);
    const options = [[general.counterAsk, requests[current]], ...followUps];
    choices.replaceChildren(...options.map(([caption, pair]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = local(caption);
      button.onclick = () => select(pair, button);
      return button;
    }));
    select(options[0][1], choices.firstChild);
    modal.showModal();
    byId('counter-title').focus({ preventScroll: true });
  };
  byId('counter-close').onclick = () => modal.close();
  byId('counter-copy').onclick = async event => {
    const phrase = selected;
    const ok = await copyText(phrase.join('\n\n'), event.currentTarget);
    if (phrase === selected) status.textContent = t(ok ? 'counterDone' : 'counterError');
  };
  byId('counter-image').onclick = () => exportCounter(current, selected).catch(() => {
    status.textContent = t('counterError');
  });
}
