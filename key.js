// Each choice either asks a more precise question or suggests existing guides.
// Keep the answers inside the dialog. Only a deliberate save touches the folder.
const situations = [
  ['lost', 'wallet', 'J’ai perdu quelque chose', 'ضاع ليا شي حاجة', /ضاعت?|تسرق|سرقو|perd[uie]|perte|vole|baztam|beztam|bztam|da3|day3|tsr[e9q]/],
  ['dispute', 'messages-square', 'Je veux signaler un problème', 'بغيت نشكي ولا نبلّغ', /شكا|نشكي|نبلغ|نصب|reclam|arnaqu|plainte|litige|signaler|chki|chka|nseb/],
  ['papers', 'id-card', 'Il me faut un papier', 'خاصني شي وثيقة', /وثائق|وراق|وثيقة|papier|document|wra9|lbitaka|بطاق/],
  ['travel', 'plane', 'Je prépare un voyage', 'غادي نسافر', /سافر|سفر|نسافر|باسبور|voyag|partir|passeport|nsafr|nsafe|paspor/],
  ['study', 'school', 'Je poursuis mes études', 'بغيت نكمّل قرايتي', /قرا|الباك|منحة|etud|facult|bac|bourse|n9ra|9raya|min7a/],
  ['family', 'users-round', 'J’ai besoin d’aide ou de soins', 'محتاج دعم ولا موعد طبي', /سبيطار|مستشف|الدعم|اجتماعي|hopital|social|sbitar|da3m/],
  ['car', 'car', 'Je m’occupe de ma voiture', 'عندي شي حاجة ديال الطوموبيل', /طوموبيل|سيارة|رخصة|voiture|vehicule|permis|tomobil/],
  ['job', 'building-2', 'Je cherche du travail ou je me lance', 'كنقلب على خدمة ولا غنبدا مشروع', /خدم|مشروع|emploi|entreprise|societe|travaill|khdma|projet/],
  ['house', 'house', 'J’achète ou je possède un bien', 'بغيت نشري دار ولا عندي عقار', /السكن|عقار|نشري دار|maison|logement|foncier|terrain|sakane/],
  ['phone', 'phone', 'J’ai un souci avec ma ligne', 'عندي مشكل فالخط', /ريزو|خط|تلفون|اتصالات|reseau|numero|operateur|telephon|telecom|tilifon/]
];

// A string points to another question. An array names the guides to open in order.
const questions = {
  lost: {
    ask: ['Qu’est-ce qui a disparu ?', 'شنو اللي ضاع ليك؟'], multi: true,
    choices: [
      ['Ma carte bancaire', 'الكارطة البنكية', ['opposition']],
      ['Mon téléphone ou ma SIM', 'التلفون ولا الشريحة', ['sim']],
      ['Ma carte nationale', 'البطاقة الوطنية', ['perte']],
      ['Mon permis de conduire', 'البيرمي', ['permis']]
    ]
  },
  dispute: {
    ask: ['Que concerne le problème ?', 'على شنو المشكل؟'],
    choices: [
      ['Un achat ou une livraison', 'شي حاجة شريتها ولا التوصيل', ['consommateur']],
      ['Une administration publique', 'إدارة عمومية', ['chikaya']],
      ['Ma banque', 'البنك ديالي', 'bank'],
      ['Mon assurance', 'التأمين ديالي', ['assurance']],
      ['Internet ou le téléphone', 'الإنترنت ولا التلفون', 'phone'],
      ['Une arnaque ou un contenu en ligne', 'النصب ولا محتوى فالإنترنت', ['eblagh']],
      ['L’utilisation de mes données', 'استعمال المعطيات ديالي', ['cndp']],
      ['Un dossier déjà au tribunal', 'ملف فالمحكمة', ['mahakim']]
    ]
  },
  bank: {
    ask: ['Que voulez-vous faire avec votre banque ?', 'شنو بغيتي تدير مع البنك؟'],
    choices: [
      ['Bloquer une carte perdue ou utilisée sans mon accord', 'نوقف كارطة ضاعت ولا تستعملات بلا إذن ديالي', ['opposition']],
      ['Déposer une réclamation ou chercher une médiation', 'نقدم شكاية ولا نطلب الوساطة', ['mediation']]
    ]
  },
  papers: {
    ask: ['De quel document s’agit-il ?', 'شنو هي الوثيقة؟'],
    choices: [
      ['Carte nationale', 'البطاقة الوطنية', 'identity'],
      ['Acte de naissance', 'عقد الازدياد', ['naissance']],
      ['Extrait du casier judiciaire', 'السجل العدلي', ['casier']],
      ['Preuve de nationalité', 'شهادة الجنسية', ['nationalite']],
      ['Passeport', 'الباسبور', 'passport'],
      ['Apostille pour un document à présenter à l’étranger', 'أبوستيل لوثيقة غنستعملها فالخارج', ['apostille']]
    ]
  },
  identity: {
    ask: ['Où en êtes-vous avec votre carte ?', 'فين وصلتي مع البطاقة ديالك؟'],
    choices: [
      ['Je veux la faire ou la renouveler', 'بغيت نصايبها ولا نجددها', ['cnie']],
      ['Je l’ai perdue ou on me l’a volée', 'ضاعت ليا ولا تسرقات', ['perte']],
      ['Je veux utiliser mon identité sur mon téléphone', 'بغيت نستعمل الهوية فالتلفون', ['eid']]
    ]
  },
  travel: {
    ask: ['Que faut-il préparer ?', 'شنو خاصك توجّد؟'],
    choices: [
      ['Un passeport', 'الباسبور', 'passport'],
      ['Un rendez-vous au consulat', 'موعد فالقنصلية', ['consulat']],
      ['Un billet de train', 'تذكرة التران', ['train']],
      ['L’horaire d’un avion', 'وقت الطيارة', ['vol']],
      ['Le budget de la route', 'مصروف الطريق', 'road']
    ]
  },
  passport: {
    ask: ['Pour qui et où déposez-vous ?', 'لمن وفين غادي تدفع الطلب؟'],
    choices: [
      ['Un adulte au Maroc', 'لشي واحد كبير فالمغرب', 'stamp'],
      ['Première demande pour un enfant au Maroc', 'أول طلب لشي طفل فالمغرب', ['mineur', 'timbre']],
      ['Je suis à l’étranger', 'أنا خارج المغرب', ['consulat']],
      ['J’ai seulement besoin du timbre', 'خاصني غير التمبر', ['timbre']]
    ]
  },
  stamp: {
    ask: ['Avez-vous le code du timbre ?', 'عندك كود التمبر؟'],
    choices: [
      ['Oui, je prépare le dossier', 'إيه، كنوجد الملف', ['passport']],
      ['Pas encore', 'مازال', ['timbre', 'passport']]
    ]
  },
  study: {
    ask: ['Où en êtes-vous dans vos études ?', 'فين وصلتي فالقراية؟'],
    choices: [
      ['Je consulte mes notes ou mon emploi du temps', 'كنقلب على النقط ولا استعمال الزمن', ['massar']],
      ['Je veux passer le bac en candidat libre', 'بغيت ندوز الباك حر', ['baclibre']],
      ['Je cherche une formation après le bac', 'كنقلب على تكوين من بعد الباك', 'schools'],
      ['Je prépare ma vie étudiante', 'كنوجد للحياة الجامعية', 'campus']
    ]
  },
  schools: {
    ask: ['Quelles pistes voulez-vous comparer ?', 'شنو بغيتي تقارن؟'], multi: true,
    choices: [
      ['Écoles et facultés à accès limité', 'المدارس والكليات بالانتقاء', ['postbac']],
      ['Classes préparatoires', 'الأقسام التحضيرية', ['cpge']],
      ['Formation professionnelle', 'التكوين المهني', ['formation']]
    ]
  },
  campus: {
    ask: ['De quoi aurez-vous besoin ?', 'شنو غادي تحتاج؟'], multi: true,
    choices: [
      ['Une bourse', 'المنحة', ['bourse']],
      ['Une chambre en cité universitaire', 'بيت فالحي الجامعي', ['cite']],
      ['Des repas au restaurant universitaire', 'الماكلة فالمطعم الجامعي', ['restaurant']]
    ]
  },
  family: {
    ask: ['Quelle aide cherchez-vous ?', 'شنو محتاج؟'],
    choices: [
      ['Prendre ou modifier un rendez-vous à l’hôpital', 'ناخد ولا نبدل موعد فالسبيطار', ['mawiidi']],
      ['Demander l’aide sociale directe', 'نطلب الدعم الاجتماعي المباشر', 'aid'],
      ['Obtenir un identifiant civil et social', 'ناخد المعرّف المدني والاجتماعي', ['rnp']],
      ['Inscrire mon foyer au registre social', 'نسجل الأسرة فالسجل الاجتماعي', ['rsu']],
      ['Acheter ma résidence principale', 'نشري السكن الرئيسي', ['logement']]
    ]
  },
  aid: {
    ask: ['Toute la famille a-t-elle un identifiant civil et social (IDCS) ?', 'واش كل واحد فالأسرة عندو المعرّف المدني والاجتماعي؟'],
    choices: [
      ['Non ou je ne sais pas', 'لا ولا ما عارفش', ['rnp', 'rsu', 'aides']],
      ['Oui, tout le monde', 'إيه، كلشي', 'household']
    ]
  },
  household: {
    ask: ['Votre foyer est-il déjà inscrit au RSU ?', 'واش الأسرة مسجلة فالسجل الاجتماعي الموحد؟'],
    choices: [
      ['Non ou à vérifier', 'لا ولا خاصني نتأكد', ['rsu', 'aides']],
      ['Oui, déjà inscrit', 'إيه، مسجلين', ['aides']]
    ]
  },
  car: {
    ask: ['Que voulez-vous régler ?', 'شنو بغيتي تقضي؟'],
    choices: [
      ['Je viens d’acheter une voiture d’occasion', 'شريت طوموبيل مستعملة', ['mutation', 'vignette']],
      ['Je vends ma voiture', 'كنبيع الطوموبيل', ['mutation']],
      ['Payer la taxe annuelle', 'نخلص الضريبة السنوية', ['vignette']],
      ['Renouveler ou remplacer mon permis', 'نجدد ولا نبدل البيرمي', ['permis']],
      ['Consulter les amendes ou les points', 'نشوف المخالفات ولا النقط', ['infractions']],
      ['Prendre l’autoroute', 'نسافر فالأوطوروت', 'road']
    ]
  },
  road: {
    ask: ['Que voulez-vous prévoir sur l’autoroute ?', 'شنو بغيتي توجد للأوطوروت؟'], multi: true,
    choices: [
      ['Calculer ou partager les frais', 'نحسب ولا نقسم مصاريف الطريق', ['autoroute']],
      ['Recharger mon pass Jawaz', 'نعمر جواز', ['jawaz']]
    ]
  },
  job: {
    ask: ['Quel est votre projet ?', 'شنو ناوي تدير؟'],
    choices: [
      ['Passer un concours public', 'ندوز مباراة فالوظيفة العمومية', ['concours']],
      ['Devenir auto-entrepreneur', 'نولي مقاول ذاتي', ['autoentrepreneur']],
      ['Vérifier une entreprise', 'نتأكد من شي شركة', ['entreprise']],
      ['Chercher et réserver un nom commercial', 'نقلب على اسم تجاري ونحجزو', ['entreprise', 'nom']],
      ['Apprendre un métier', 'نتعلم حرفة', ['formation']]
    ]
  },
  house: {
    ask: ['Que voulez-vous vérifier ou obtenir ?', 'شنو بغيتي تشوف ولا تاخد؟'], multi: true,
    choices: [
      ['L’aide pour acheter mon logement', 'دعم شرا السكن', ['logement']],
      ['Un certificat de propriété', 'شهادة الملكية', ['propriete']],
      ['Un plan cadastral', 'التصميم العقاري', ['cadastre']],
      ['Des alertes sur mon titre foncier', 'تنبيهات على الرسم العقاري', ['mohafadati']]
    ]
  },
  phone: {
    ask: ['Qu’est-ce qui se passe avec votre ligne ?', 'شنو واقع فالخط ديالك؟'],
    choices: [
      ['J’ai perdu mon téléphone ou ma SIM', 'ضاع ليا التلفون ولا الشريحة', ['sim']],
      ['La facture ou la connexion pose problème', 'عندي مشكل فالفاتورة ولا فالكونيكسيون', ['telecom']],
      ['Je change d’opérateur et je veux garder mon numéro', 'بغيت نبدل الشركة ونخلي النمرة', ['portabilite']]
    ]
  }
};

Object.assign(general, {
  unlock: ['Je ne sais pas par où commencer', 'ما عارفش منين نبدا'],
  keyTitle: ['La clé de Daleel', 'مفتاح دليل'],
  keyStart: ['Que vous arrive-t-il ?', 'شنو واقع ليك؟'],
  keyIntro: ['Choisissez votre situation. Les réponses restent ici et s’effacent à la fermeture.', 'اختار الحالة ديالك. الأجوبة كتبقى هنا وكتمحى ملي كتسد النافذة.'],
  keyMultiple: ['Choisissez une ou plusieurs réponses.', 'اختار جواب واحد ولا كثر.'],
  keyNext: ['Voir mon parcours', 'نشوف المسار ديالي'],
  keyBack: ['Retour', 'رجوع'],
  keyRetry: ['Recommencer', 'نعاود من الأول'],
  keyRoute: ['Votre parcours', 'المسار ديالك'],
  keyPreview: ['Ouvrez une étape ou gardez ces guides dans votre dossier. Vérifiez ce qui s’applique à votre situation.', 'حل شي مرحلة ولا زيد هاد الأدلة للملف ديالك. تأكد شنو كيناسب الحالة ديالك.'],
  keySave: ['Ajouter à mon dossier', 'نزيد لملفي']
});

function suggestKey(query) {
  const match = situations.find(row => row[4].test(normalize(query)));
  const button = byId('unlock');
  button.value = match?.[0] || '';
  button.querySelector('span').textContent = match
    ? local(['Me guider', 'ورّيني الطريق']) + ' · ' + local(match.slice(2, 4)) : t('unlock');
}

function initKey() {
  const modal = byId('key');
  const title = byId('key-title');
  const list = byId('key-list');
  const next = byId('key-next');
  const previous = byId('key-back');
  const restart = byId('key-retry');
  const trail = [];

  function ask(id = '', label = '', route = null) {
    trail.push({ id, label, route, selected: new Set() });
    draw();
  }

  function draw() {
    const { id, label, route, selected } = trail.at(-1);
    const question = questions[id];
    const multi = question?.multi;
    const compact = !id && !route;
    title.textContent = route ? t('keyRoute') : question ? local(question.ask) : t('keyStart');
    byId('key-caption').textContent = label || t('keyTitle');
    const hint = byId('key-hint');
    hint.hidden = !!question && !multi;
    hint.textContent = t(route ? 'keyPreview' : multi ? 'keyMultiple' : 'keyIntro');
    previous.hidden = trail.length < 2;
    restart.hidden = trail.length < 3;
    list.classList.toggle('key-grid', compact);
    list.replaceChildren();
    next.hidden = !route && !multi;
    next.disabled = !!multi && !selected.size;
    next.onclick = null;
    if (route) {
      const saved = route.every(slug => state.plan.includes(slug));
      next.textContent = t(saved ? 'folder' : 'keySave');
      next.onclick = () => {
        if (!saved) changePlan(route);
        modal.close();
        showPlan();
      };
      for (const slug of route) {
        const link = document.createElement('a');
        link.href = '#' + slug;
        link.innerHTML = Doors.door(slug, .18) + '<span><strong></strong><small></small></span><svg aria-hidden="true"><use href="#i-arrow"/></svg>';
        link.querySelector('strong').textContent = local(guides[slug].title);
        link.querySelector('small').textContent = local(guides[slug].subtitle);
        list.append(link);
      }
    } else if (multi) {
      for (const [fr, ary, [slug]] of question.choices) {
        const row = document.createElement('label');
        row.innerHTML = '<input type="checkbox"><span></span>';
        row.lastChild.textContent = local([fr, ary]);
        const box = row.firstChild;
        box.value = slug;
        box.checked = selected.has(slug);
        box.onchange = () => {
          if (box.checked) selected.add(slug);
          else selected.delete(slug);
          next.disabled = !selected.size;
        };
        list.append(row);
      }
      next.textContent = t('keyNext');
      // Follow the recommended order even when the boxes were selected in reverse.
      next.onclick = () => ask('', label, question.choices.flatMap(row => row[2]).filter(slug => selected.has(slug)));
    } else {
      const choices = question ? question.choices : situations.map(([name, icon, fr, ary]) => [fr, ary, name, icon]);
      for (const [fr, ary, target, icon] of choices) {
        const button = document.createElement('button');
        button.type = 'button';
        button.value = Array.isArray(target) ? target.join(',') : target;
        button.innerHTML = (icon ? '<svg aria-hidden="true"><use href="#i-' + icon + '"/></svg>' : '') +
          '<span></span><svg aria-hidden="true"><use href="#i-arrow"/></svg>';
        const answer = local([fr, ary]);
        button.querySelector('span').textContent = answer;
        button.onclick = () => Array.isArray(target) ? ask('', answer, target) : ask(target, answer);
        list.append(button);
      }
    }
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    title.focus({ preventScroll: true });
  }
  previous.onclick = () => { trail.pop(); draw(); };
  restart.onclick = () => { trail.length = 1; draw(); };
  byId('key-close').onclick = () => modal.close();
  modal.onclose = () => {
    if (modal.open) return;
    trail.length = 0;
    list.replaceChildren();
    title.textContent = byId('key-caption').textContent = '';
    next.onclick = null;
  };
  byId('unlock').onclick = event => {
    trail.length = 0;
    byId('key-close').setAttribute('aria-label', t('close'));
    const match = situations.find(row => row[0] === event.currentTarget.value);
    if (match) {
      trail.push({ id: '' });
      ask(match[0], local(match.slice(2, 4)));
    } else ask();
  };
}
