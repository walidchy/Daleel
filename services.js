// Each URL points to the issuing body or its guidance. When different, service is the action link.
const decemberReview = ['Guide du 29 décembre 2026', 'دليل 29 دجنبر 2026'];
const registers = 'https://anss.gov.ma/fr/etapes-de-demande-de-benefice';
const services = {
  rnp: {
    theme: 'rights', title: ['Inscription au RNP', 'السجل الوطني للسكان'], scope: ['Identité sociale', 'الهوية الاجتماعية'],
    subtitle: ['Obtenir un identifiant civil et social pour chaque membre de la famille.', 'خرج المعرّف الرقمي المدني والاجتماعي لكل واحد فالدار.'],
    url: registers, service: 'https://www.rnp.ma/', tags: 'rnp idcs identifiant preinscription السجل الوطني للسكان المعرف الرقمي السوسيال رقم التسجيل',
    facts: [[['Pour qui ?', 'لمن؟'], ['Chaque personne, enfants compris', 'كل واحد حتى الدراري']], [['Sur place', 'فين تمشي؟'], ['Centre de services aux citoyens', 'مركز خدمات المواطنين']]],
    steps: [
      ['household','Faire le point en famille','شوف شكون باقي ما تسجلش','Vérifiez qui a déjà son IDCS. Chaque enfant a besoin du sien pour la suite au RSU.','شوف شكون عندو المعرّف ديالو. حتى الدراري خاص كل واحد فيهم يكون عندو المعرّف باش تسجلو فالسجل الاجتماعي.'],
      ['prerequest','Préparer la visite','وجد للزيارة','Sur rnp.ma, faites la préinscription et choisissez un rendez-vous au centre de services aux citoyens.','دير التسجيل المسبق فالموقع ديال السجل وخذ موعد فمركز خدمات المواطنين.'],
      ['visit','Passer au centre','سير للمركز','Relevez la liste de pièces donnée pour chaque personne. Présentez-vous au centre avec ces documents.','شوف الوثائق المطلوبة لكل واحد ومشي للمركز ومعاك هاد الوثائق.'],
      ['receipt','Conserver les identifiants','خبي المعرّفات','Surveillez vos SMS, vos e-mails ou votre courrier. Gardez les identifiants reçus pour la déclaration du foyer.','راقب الميساجات والإيميل والبريد. احتافظ بالمعرّفات باش تصرّح بالأسرة.']
    ]
  },
  rsu: {
    theme: 'rights', title: ['Inscription au RSU', 'السجل الاجتماعي الموحد'], scope: ['Foyer', 'الأسرة'],
    subtitle: ['Déclarer son foyer pour obtenir son indice socio-économique.', 'سجل الأسرة باش تعرف المؤشر الاجتماعي والاقتصادي ديالها.'],
    url: registers, service: 'https://www.rsu.ma/', tags: 'rsu idcs indice foyer moachir السجل الاجتماعي الموحد مؤشر تنقيط الأسرة',
    facts: [[['Avant de commencer', 'قبل ما تبدا'], ['IDCS de chacun', 'المعرّف ديال كل واحد']], [['Dépôt', 'الدفع'], ['En ligne ou au centre', 'أونلاين ولا فالمركز']]],
    steps: [
      ['rnp','Réunir les IDCS','جمع المعرّفات','Vérifiez que toutes les personnes du foyer sont inscrites au RNP avant de commencer la demande.','تأكد باللي كلشي فالدار مسجل فالسجل الوطني للسكان قبل ما تبدا الطلب.'],
      ['login','Choisir le déclarant','اختارو شكون غيصرّح','La personne qui déclare le foyer se connecte sur rsu.ma avec son propre identifiant.','اللي غيصرّح بالأسرة كيدخل لموقع السجل الاجتماعي بالمعرّف ديالو.'],
      ['household','Décrire le foyer','عمر المعلومات ديال الأسرة','Préparez la composition du ménage, ses revenus et ses conditions de vie. Relisez les réponses ensemble.','وجد شكون ساكن معاكم والمداخيل وظروف العيش وراجعو الأجوبة مجموعين.'],
      ['submit','Envoyer et consulter l’indice','صيفط وشوف المؤشر','Validez en ligne ou au centre de services aux citoyens. Consultez ensuite les critères du programme d’aide choisi.','أكد الطلب فالموقع ولا فمركز خدمات المواطنين. من بعد شوف المؤشر والشروط ديال الدعم اللي بغيتي.']
    ]
  },
  cite: {
    theme: 'school', title: ['Cité universitaire', 'الحي الجامعي'], scope: ['Vie étudiante', 'الحياة الجامعية'],
    subtitle: ['Préparer une demande de logement étudiant auprès de l’ONOUSC.', 'وجد طلب السكن فالحي الجامعي.'],
    url: 'https://www.onousc.ma/etudiant-marocain', service: 'https://logement.onousc.ma/', tags: 'hay jami3i ljami3i l7ay cité universitaire campus internat logement sakan onousc السكن الجامعي الحي الجامعي ليحي',
    facts: [[['Public', 'الفئة'], ['Étudiants marocains', 'الطلبة المغاربة']], [['Sélection', 'الانتقاء'], ['Critères sociaux', 'حسب الوضعية الاجتماعية']]],
    steps: [
      ['eligible','Vérifier les conditions','راجع الشروط','Vérifiez que vous résidez hors de la ville d’études, sans emploi, et que votre établissement supérieur public n’a pas d’internat.','تأكد بلي ساكن خارج المدينة فين كتقرا وما خدامش، وأن المؤسسة العمومية ديال التعليم العالي ديالك ما فيهاش داخلية.'],
      ['date','Vérifier la campagne','شوف فترة التسجيل','Consultez l’année et les dates sur le portail. Notez la clôture de la campagne qui vous concerne.','شوف العام الجامعي وفترة الترشيح فالموقع وقيد آخر أجل اللي كينطبق عليك.'],
      ['household','Préparer les renseignements sociaux','وجد المعلومات العائلية','Rassemblez les informations sur la situation de vos parents, leurs revenus et le nombre d’enfants à charge.','وجد الوضعية ديال الوالدين والمداخيل ديالهم وشحال من ولد كيتكلفو بيه.'],
      ['submit','Déposer et suivre','دفع وتبع','Suivez la liste des pièces de la campagne. Gardez la preuve de candidature et consultez les consignes de la cité en cas d’admission.','تبع لائحة الوثائق ديال هاد العام. خبي ما يثبت الترشيح وإلا تقبلتي شوف تعليمات الحي.']
    ]
  },
  restaurant: {
    theme: 'school', title: ['Restaurant universitaire', 'المطعم الجامعي'], scope: ['Vie étudiante', 'الحياة الجامعية'], tool: 'meals',
    subtitle: ['Prévoir les repas du mois et vérifier les heures de service.', 'حسب مصروف الماكلة فالشهر وشوف فوقاش كيحل المطعم.'],
    url: 'https://www.onousc.ma/Acces-aux-restaurants-universitaires', tags: 'resto restau onousc mat3am makla repas ticket déjeuner diner الماكلة الريسطو المطعم تذكرة الغدا العشا',
    facts: [[['Repas', 'الوجبة'], ['1,40 DH', '1,40 درهم']], [['Déjeuner', 'الغدا'], ['11 h – 14 h', 'من 11 حتى 14']], [['Dîner', 'العشا'], ['18 h – 21 h', 'من 18 حتى 21']]],
    steps: [
      ['locate','Vérifier l’accès','تأكد كيفاش تدخل','Demandez à la cité quel restaurant dessert votre établissement et quel justificatif présenter.','سول فالحي على المطعم اللي تابع للمؤسسة ديالك وشنو توري باش تدخل.'],
      ['time','Choisir les jours de présence','اختار الأيام','Comptez les jours où vous mangerez sur place. Excluez les dimanches et jours fériés, puis vérifiez les horaires locaux.','حسب شحال من نهار غتاكل تما وحيد نهار الحد وأيام العطل الرسمية. تأكد من التوقيت فالمطعم ديالك.'],
      ['amount','Prévoir le budget','حسب المصروف','Indiquez le nombre de jours et choisissez un ou deux repas par jour. Confirmez le tarif et le mode de paiement sur place.','دخل عدد الأيام واختار وجبة ولا جوج فالنهار. تأكد من الثمن وطريقة الخلاص فالمطعم.']
    ]
  },
  massar: {
    theme: 'school', title: ['Massar élève', 'مسار متمدرس'], scope: ['Scolarité', 'التمدرس'],
    subtitle: ['Retrouver les notes, l’emploi du temps et les dates d’examen.', 'شوف النقط واستعمال الزمن والتواريخ ديال الامتحانات.'],
    url: 'https://www.men.gov.ma/fr/', service: 'https://massarservice.men.gov.ma/moutamadris', tags: 'massar moutamadris motamadris notes résultats bulletin waliye no9at masar نقط مسار نتائج فروض ولي',
    steps: [
      ['account','Ouvrir le bon espace','دخل للفضاء المناسب','Utilisez Moutamadris pour votre compte élève. Pour le suivi par un parent, choisissez Massar Waliye sur le site du ministère.','إلا كنت تلميذ دخل لمتمدرس. إلا كنتي ولي الأمر اختار مسار ولي من موقع الوزارة.'],
      ['login','Se connecter','دخل لحسابك','Préparez vos accès scolaires. En cas de blocage, demandez de l’aide à votre établissement.','وجد معلومات الدخول ديال المدرسة. إلا ما قدرتيش تدخل سول الإدارة ديال المؤسسة.'],
      ['choices','Choisir la période','اختار الدورة','Vérifiez l’année et la période des notes. Signalez à l’établissement toute différence avec votre bulletin.','راجع العام والدورة ديال النقط. إلا كان شي فرق مع بيان النقط تاصل بالمؤسسة.'],
      ['date','Noter le prochain examen','قيد الامتحان الجاي','Comparez l’emploi du temps et les examens programmés. Gardez la prochaine date ci-dessous.','قارن استعمال الزمن مع مواعيد الامتحانات وقيد أقرب تاريخ لتحت.']
    ]
  },
  mutation: {
    theme: 'road', title: ['Carte grise et vente', 'تحويل ملكية السيارة'], scope: ['Véhicule d’occasion', 'طوموبيل مستعملة'],
    subtitle: ['Acheter ou vendre un véhicule déjà immatriculé au Maroc.', 'شري ولا بيع طوموبيل مسجلة فالمغرب وبدل الملكية.'],
    url: 'https://www.narsa.ma/fr/lancement-du-portail-mutation-des-vehicules', service: 'https://www.mutationvehicule.ma/', tags: 'carte grise lacarte griza mutation véhicule achat vente occasion narsa tomobil sayara لاكارط كريز لكارط گريز بيع شرا طوموبيل نقل ملكية',
    facts: [[['Série', 'الترقيم'], ['Normale', 'عادي']], [['Dépôt', 'الدفع'], ['Agence agréée', 'وكالة معتمدة']]],
    steps: [
      ['registration','Identifier le véhicule','تأكد من الطوموبيل','Comparez la carte grise avec les informations du véhicule et du vendeur. Vérifiez que le véhicule relève de la série normale.','قارن لاكارط گريز مع معلومات الطوموبيل والمول ديالها. شوف واش الترقيم عادي.'],
      ['rights','Vérifier les oppositions','شوف واش كاين تعرض','En cas d’opposition, demandez la mainlevée à l’organisme qui l’a émise avant de déposer le dossier.','إلا كان تعرض على الطوموبيل، طلب رفع اليد من الجهة اللي دارتو قبل دفع الملف.'],
      ['declare','Déclarer la transaction','صرحو بالبيع والشرا','Vendeur et acheteur complètent chacun leur partie sur le portail de mutation. Suivez les consignes de signature et de légalisation.','البايع والشاري كل واحد كيعمر الجزء ديالو فبوابة التحويل. تبعو تعليمات التوقيع وتصحيح الإمضاء.'],
      ['deposit','Déposer dans les délais','دفع فالوقت','Préparez les pièces indiquées. La NARSA prévoit le dépôt en agence agréée Al Barid Bank ou Barid Cash dans les 30 jours après légalisation de la signature de vente. Gardez le récépissé.','وجد الوثائق المطلوبة. حسب نارسا دفع فوكالة معتمدة ديال البريد بنك ولا بريد كاش فـ30 يوم من تصحيح الإمضاء ديال البيع. خبي الوصل.']
    ]
  },
  infractions: {
    theme: 'road', title: ['Infractions routières', 'مخالفات السير'], scope: ['Permis à points', 'رخصة السياقة بالنقط'],
    subtitle: ['Consulter les infractions et le solde de points auprès de la NARSA.', 'شوف المخالفات وشحال بقا ليك من نقطة فالبيرمي.'],
    url: 'https://infractionsroutieres.narsa.gov.ma/', tags: 'narsa amende radar pv permis points mokhalafat gharama غرامة رادار مخالفات السير بلاكة النقط',
    steps: [
      ['login','Accéder au service NARSA','دخل لخدمة نارسا','Ouvrez directement le portail officiel. Utilisez le mode d’accès correspondant à votre situation.','دخل مباشرة للموقع الرسمي واختار طريقة الدخول المناسبة للحالة ديالك.'],
      ['posting','Comparer les informations','قارن المعلومات','Consultez le relevé et le solde de points. Pour chaque avis, comparez la date et le véhicule avec vos documents.','شوف لائحة المخالفات ورصيد النقط. قارن التاريخ والطوموبيل فكل إشعار مع الأوراق ديالك.'],
      ['pay','Vérifier les suites possibles','شوف شنو تقدر تدير','Pour un radar automatique, vérifiez si le portail propose le paiement. Consultez les instructions de l’avis en cas de désaccord.','إلا كانت مخالفة ديال الرادار شوف واش كاين الخلاص فالموقع. إلا ما متافقش مع المخالفة راجع التعليمات فالإشعار.'],
      ['proof','Conserver le justificatif','خبي التوصيل','Après un règlement, gardez le reçu et vérifiez le statut avant tout nouveau paiement.','من بعد الخلاص خبي الوصل وشوف حالة المخالفة قبل ما تعاود تخلص.']
    ]
  },
  autoroute: {
    theme: 'road', title: ['Budget autoroute', 'مصاريف لوطوروت'], scope: ['Trajet en voiture', 'السفر بالطوموبيل'], tool: 'trip',
    subtitle: ['Estimer le carburant et les péages, puis partager les frais.', 'حسب المازوط ولا ليصانص والپياج وقسم المصاريف.'],
    url: 'https://www.adm.co.ma/fr/faq/comment-planifier-mon-voyage-a-lavance', service: 'https://www.admtrafic.ma/', tags: 'adm trafic autoroute jawaz péage carburant trajet essence diesel cout prix covoiturage lotoroute tri9 لوطوروت الطريق السيار جواز المازوط لصانص بياج',
    steps: [
      ['route','Définir le trajet','حدد الطريق','Repérez les échangeurs d’entrée et de sortie et la distance totale, retour compris si besoin.','حدد منين غتدخل وفين غتخرج وحسب المسافة كاملة، حتى الرجعة إلا كنتي غترجع.'],
      ['amount','Relever les péages','شوف ثمن الپياج','Consultez ADM Trafic pour votre classe de véhicule. Additionnez les péages de tous les tronçons retenus.','شوف فـ ADM Trafic الثمن حسب الصنف ديال الطوموبيل وجمع الپياج ديال الطريق كاملة.'],
      ['payment','Partager le budget','قسم المصاريف','Indiquez la consommation moyenne aux 100 km, le prix du litre et le nombre de personnes qui paient, conducteur inclus s’il participe.','دخل الاستهلاك فـ100 كلم وثمن اللتر وشحال من واحد غيخلص، حسب حتى السائق إلا كان مشارك.'],
      ['time','Vérifier le trafic','تأكد من حالة الطريق','Avant de partir, consultez le trafic et les aires de service sur votre trajet.','قبل ما تشد الطريق شوف حركة السير وفين كاينين باحات الاستراحة.']
    ]
  },
  vol: {
    theme: 'road', title: ['Horaires des vols', 'مواقيت الطيارات'], scope: ['Aéroport', 'المطار'],
    subtitle: ['Vérifier un départ ou une arrivée dans un aéroport marocain.', 'تأكد من وقت الإقلاع ولا الوصول فمطار مغربي.'],
    url: 'https://www.onda.ma/mobile/Site-Mobile/Recherche', tags: 'onda aeroport avion vol tayara matar arrivée départ terminal horaire طيارة مطار رحلة إقلاع وصول',
    steps: [
      ['ticket','Relever le numéro de vol','قيد رقم الرحلة','Gardez la date, la compagnie et la référence du vol figurant sur le billet. Attention au changement de jour après minuit.','وجد التاريخ والشركة ورقم الرحلة اللي فالتذكرة. رد البال لتبديل النهار من بعد نص الليل.'],
      ['place','Choisir le bon aéroport','اختار المطار الصحيح','Sur le site de l’ONDA, indiquez l’aéroport puis le départ ou l’arrivée. Sélectionnez la date et la tranche horaire.','فموقع المكتب الوطني للمطارات، اختار المطار ومن بعد الإقلاع ولا الوصول. حدد النهار والفترة ديال الوقت.'],
      ['time','Confirmer avec la compagnie','تأكد مع الشركة','Repérez le bon vol dans les résultats. Avant le déplacement, revérifiez l’horaire et les consignes d’enregistrement auprès de la compagnie.','قلب على الرحلة ديالك فالنتائج. قبل ما تمشي، عاود تأكد من الوقت وتعليمات التسجيل مع شركة الطيران.']
    ]
  },
  apostille: {
    theme: 'papers', title: ['Apostille', 'الأبوستيل'], scope: ['Documents à l’étranger', 'وثائق للخارج'],
    subtitle: ['Préparer un acte marocain demandé par une administration étrangère.', 'وجد وثيقة مغربية طلباتها منك إدارة فالخارج.'],
    url: 'https://www.apostille.ma/fr/index.aspx', service: 'https://www.apostille.ma/fr/deposer_demande.aspx', tags: 'apostil apostille legalisation étranger convention la haye تصديق المصادقة ابوستيل ابوسطيل أبوستيل',
    facts: [[['À préciser', 'حدد'], ['Pays destinataire', 'البلد اللي غتستعمل فيه الوثيقة']], [['Portée', 'الدور'], ['Origine de l’acte', 'مصدر الوثيقة']]],
    steps: [
      ['case','Confirmer la demande','تأكد شنو مطلوب','Demandez au destinataire quel acte présenter. Vérifiez sur le portail que le pays et le document relèvent de l’apostille.','سول الجهة اللي غتعطيها الوثيقة شنو بغات بالضبط. تأكد فالموقع واش البلد والوثيقة كيدخلو فالأبوستيل.'],
      ['format','Identifier le document','حدد الوثيقة','Relevez l’autorité qui a signé ou légalisé l’acte. Précisez si vous présentez un original ou une copie légalisée.','شوف شكون وقّع الوثيقة ولا صادق عليها. حدد واش عندك الأصل ولا نسخة مصادق عليها.'],
      ['register','Remplir la demande','عمر الطلب','Renseignez les coordonnées de la personne qui dépose, ajoutez les documents et indiquez le pays de destination.','دخل معلومات اللي غيدفع الطلب وزيد الوثائق وحدد البلد اللي غتستعمل فيه الأوراق.'],
      ['office','Repérer le guichet compétent','شوف فين تدفع','Suivez les indications du portail pour le dépôt auprès de l’autorité compétente. Conservez la référence pour vérifier l’apostille délivrée.','تبع تعليمات البوابة باش تدفع عند الجهة المختصة. خبي المرجع باش تقدر تتأكد من الأبوستيل ملي تخرج.']
    ]
  },
  nationalite: {
    theme: 'papers', title: ['Certificat de nationalité', 'شهادة الجنسية'], scope: ['Justice', 'العدل'],
    subtitle: ['Demander et suivre une attestation de nationalité marocaine d’origine.', 'طلب شهادة الجنسية المغربية الأصلية وتبع الملف ديالك.'],
    url: 'https://nationalitemarocaine.justice.gov.ma/Pages', tags: 'nationalite certificat marocain jinsia jinsiya جنسية مغربية الجنسية شهادة',
    facts: [[['Suivi', 'التتبع'], ['N° de demande et date de naissance', 'رقم الطلب وتاريخ الازدياد']]],
    steps: [
      ['case','Identifier le service','تأكد من الخدمة','Vérifiez que le destinataire demande bien un certificat de nationalité d’origine. Ouvrez une nouvelle demande sur le portail de la Justice.','تأكد باللي طلبو منك شهادة الجنسية الأصلية. حل طلب جديد فبوابة وزارة العدل.'],
      ['papers','Comparer avec les pièces','راجع الوثائق','Suivez les rubriques du formulaire. Vérifiez l’orthographe des noms et la date de naissance sur vos documents avant de confirmer.','تبع الخانات ديال الاستمارة. قارن السميات وتاريخ الازدياد مع الوثائق قبل ما تأكد.'],
      ['track','Suivre la demande','تبع الطلب','Conservez le numéro attribué. Dans le suivi, saisissez-le avec la date de naissance de la personne concernée.','خبي رقم الطلب. فخانة التتبع دخل هاد الرقم مع تاريخ الازدياد ديال المعني بالأمر.']
    ]
  },
  mahakim: {
    theme: 'papers', title: ['Suivi au tribunal', 'تتبع ملف فالمحكمة'], scope: ['Justice', 'العدل'],
    subtitle: ['Retrouver un dossier et sa prochaine audience sur Mahakim.', 'قلب على الملف ديالك ووقت الجلسة الجاية فبوابة محاكم.'],
    url: 'https://www.mahakim.ma/suivi/dossier-suivi', tags: 'mahakim ma7akim mahkama justice audience affaire tribunal dossier plainte محاكم قضية قضايا المحكمة جلسة ملف',
    facts: [[['Référence', 'المرجع'], ['Numéro, code, année', 'الرقم والرمز والسنة']]],
    steps: [
      ['format','Choisir la recherche','اختار نوع البحث','Sur Mahakim, distinguez le dossier, le procès-verbal, la plainte et le tableau des audiences.','فبوابة محاكم فرق بين الملف والمحضر والشكاية وجدول الجلسات.'],
      ['posting','Reprendre la référence complète','نقل المرجع كامل','Recopiez séparément le numéro, le code et l’année tels qu’ils figurent sur le document du tribunal.','نقل الرقم والرمز والسنة كل واحد فخانتو كيف مكتوب فالوثيقة ديال المحكمة.'],
      ['office','Sélectionner le tribunal','اختار المحكمة','Attendez le chargement de la liste après la saisie de la référence. Vérifiez s’il faut chercher en première instance ou en appel.','تسنى حتى تبان لائحة المحاكم من بعد إدخال المرجع. تأكد واش الملف فالمحكمة الابتدائية ولا فالاستئناف.'],
      ['date','Vérifier la prochaine audience','شوف الجلسة الجاية','Comparez la date affichée à la convocation. En cas de différence ou de résultat vide, contactez le greffe.','قارن التاريخ مع الاستدعاء. إلا كان فرق ولا ما بان والو تاصل بكتابة الضبط.']
    ]
  },
  propriete: {
    theme: 'rights', title: ['Certificat de propriété', 'شهادة الملكية'], scope: ['Conservation foncière', 'المحافظة العقارية'],
    subtitle: ['Commander, suivre et vérifier un certificat auprès de l’ANCFCC.', 'طلب شهادة الملكية وتبعها وتأكد منها فموقع المحافظة العقارية.'],
    url: 'https://www.ancfcc.gov.ma/', tags: 'ancfcc titre foncier conservation terrain maison milkiya mohafada ملكية رسم عقاري دار أرض تحفيظ المحافظة العقارية',
    steps: [
      ['format','Choisir le certificat','اختار الشهادة','Dans les services en ligne, repérez « Certificat de propriété ». Le plan cadastral est un service distinct.','فالخدمات الإلكترونية قلب على شهادة الملكية. التصميم العقاري عندو خدمة بوحدو.'],
      ['posting','Préparer les références','وجد المراجع','Gardez le titre foncier à portée de main. Comparez chaque élément de sa référence avec les champs de la commande.','خلي الرسم العقاري حداك وقارن كل جزء من المرجع مع الخانة ديالو فالطلب.'],
      ['payment','Vérifier la commande','راجع الطلب','Relisez vos coordonnées et le montant affiché avant de payer. Conservez le code de suivi en lieu sûr.','راجع معلومات التواصل والثمن قبل ما تخلص. خبي كود التتبع فبلاصة آمنة.'],
      ['proof','Télécharger et vérifier','نزل وتأكد','Utilisez « Suivre » pour récupérer le document et « Vérifier » pour contrôler son authenticité.','دخل للتتبع باش تنزل الوثيقة ومن بعد لخدمة التحقق باش تتأكد من صحتها.']
    ]
  },
  consommateur: {
    theme: 'rights', title: ['Litige avec un vendeur', 'مشكل مع البايع'], scope: ['Consommation', 'الاستهلاك'],
    subtitle: ['Déposer et suivre une réclamation de consommateur après un achat.', 'دفع شكاية ديال المستهلك من بعد الشرا وتبعها.'],
    url: 'https://www.mcinet.gov.ma/fr/content/reclamations', service: 'https://reclamation.khidmat-almostahlik.ma/', tags: 'remboursement garantie retour achat arnaque vendeur colis ecommerce khidmat mostahlik plainte consommateur شكاية المستهلك ضمان شرا سلعة تعويض توصيل',
    steps: [
      ['case','Choisir le bon guichet','اختار الخدمة المناسبة','Pour un achat, ouvrez la réclamation consommateur. Pour un problème avec une administration publique, consultez plutôt le guide Chikaya.','إلا كان المشكل فشرا شي حاجة دخل لشكاية المستهلك. إلا كان مع إدارة عمومية شوف دليل شكاية.'],
      ['proof','Garder les preuves utiles','جمع ما يثبت الشرا','Préparez la date, le nom du vendeur, le reçu ou la commande et les échanges utiles. Masquez les données bancaires inutiles.','وجد التاريخ وسمية البايع والوصل ولا الطلبية والمراسلات المهمة. غطي المعلومات البنكية اللي ما محتاجينهاش.'],
      ['send','Décrire le problème','شرح المشكل','Indiquez ce que vous avez acheté, ce qui s’est passé et la solution souhaitée. Vérifiez vos coordonnées avant l’envoi.','كتب شنو شريتي وشنو وقع وشنو الحل اللي باغي. راجع معلومات التواصل قبل الإرسال.'],
      ['follow','Suivre la réponse','تبع الجواب','Gardez le numéro attribué pour consulter le traitement de la réclamation auprès du service auquel elle est transmise.','احتافظ برقم الشكاية باش تتبعها عند الجهة اللي تحولات ليها.']
    ]
  },
  entreprise: {
    theme: 'work', title: ['Fiche d’entreprise', 'معلومات على شركة'], scope: ['Registre du commerce', 'السجل التجاري'],
    subtitle: ['Retrouver une entreprise et ses documents sur DirectInfo.', 'قلب على شركة والوثائق ديالها فـ DirectInfo ديال OMPIC.'],
    url: 'https://www.directinfo.ma/', tags: 'rc ice registre commerce ompic société entreprise directinfo statuts fournisseur charika شركة مقاولة سجل تجاري مورد',
    steps: [
      ['posting','Chercher la raison sociale','قلب بالسمية القانونية','Relevez le nom exact sur le devis ou la facture. Utilisez les mots distinctifs dans la recherche OMPIC.','شوف السمية القانونية فالديفي ولا الفاتورة. قلب بالكلمات اللي كتميزها فموقع المكتب.'],
      ['identity','Écarter les homonymes','فرق بين السميات المتشابهة','Comparez les références disponibles avec celles du vendeur avant de choisir une entreprise. En cas de doute, demandez-lui ses références complètes.','قارن المراجع المتوفرة مع ديال البايع قبل ما تختار الشركة. إلا شكّيتي طلب منو المراجع كاملة.'],
      ['format','Choisir le bon document','اختار الوثيقة','Distinguez la fiche légale, les statuts et les documents financiers. Vérifiez la période couverte et le tarif avant de commander.','فرق بين البطاقة القانونية والنظام الأساسي والوثائق المالية. تأكد من الفترة والثمن قبل الطلب.']
    ]
  },
  nom: {
    theme: 'work', title: ['Certificat négatif', 'الشهادة السلبية'], scope: ['Création d’entreprise', 'تأسيس شركة'],
    subtitle: ['Réserver un nom commercial auprès de l’OMPIC.', 'حجز السمية التجارية ديال المشروع عند OMPIC.'],
    url: 'https://www.ompic.ma/fr/rcc/faq-rcc', service: 'https://nc.directentreprise.ma/', tags: 'certificat negatif dénomination nom commercial enseigne creation entreprise ompic société directentreprise تأسيس شركة مقاولة الاسم التجاري شهادة سلبية',
    facts: [[['Réservation initiale', 'الحجز الأول'], ['3 mois à compter de la délivrance', '3 شهور من نهار الإصدار']]],
    steps: [
      ['eligible','Vérifier la nature de l’activité','شوف نوع النشاط','Vérifiez auprès de l’OMPIC que l’activité relève du registre du commerce. Préparez la dénomination ou l’enseigne à réserver.','تأكد مع المكتب باللي النشاط كيدخل فالسجل التجاري. وجد اسم الشركة ولا اسم المحل اللي باغي تحجز.'],
      ['choices','Préparer des variantes','وجد اقتراحات','Repérez les noms proches et prévoyez des alternatives. Seule la réponse officielle confirme la disponibilité.','قلب على السميات اللي كتشبه لاقتراحك ووجد بدائل. الجواب الرسمي هو اللي كيأكد واش الاسم متوفر.'],
      ['pay','Déposer sur DirectEntreprise','دفع فالمنصة','Vérifiez la graphie du nom et l’activité, puis suivez les instructions de dépôt et de paiement de la plateforme.','راجع الكتابة ديال الاسم والنشاط وتبع مراحل الدفع والخلاص فالمنصة.'],
      ['date','Surveiller la date de fin','رد البال لتاريخ السالية','À réception, relevez la date d’expiration sur le certificat pour poursuivre l’immatriculation. Réserver le nom ne termine pas la création.','ملي توصلك الشهادة قيد تاريخ السالية باش تكمل التسجيل فالسجل التجاري. حجز الاسم غير مرحلة من التأسيس.']
    ]
  },
  opposition: {
    theme: 'bank', title: ['Carte bancaire perdue', 'ضاعت ليا البطاقة البنكية'], scope: ['Opposition', 'توقيف البطاقة'],
    subtitle: ['Faire opposition sans attendre en cas de perte, de vol ou d’usage frauduleux.', 'إلا ضاعت الكارطة ولا تسرقات ولا شي حد استعملها بلا إذن، طلب توقفها دابا.'],
    url: 'https://www.cmi.co.ma/fr/foire-aux-questions', tags: 'carte bancaire vol perdu bloquer opposition cb cmi banque portefeuille bztam lbztam da3t carte guichet ضاع ضاعت ليا لكارط سرقة البزطام البنكة كارت گيشي',
    steps: [
      ['rights','Faire opposition immédiatement','وقف البطاقة دابا','Appelez votre banque par son canal officiel. Le CMI peut aussi traiter l’opposition pour les banques de sa liste. Vérifiez la prise en charge sur sa page.','تاصل بالبنك ديالك من القناة الرسمية دابا. حتى مركز النقديات يقدر يوقف البطاقة إلا كان البنك فاللائحة ديالو. تأكد من الموقع.'],
      ['proof','Noter la confirmation','قيد التأكيد','Demandez la référence et l’heure de l’opposition. Ne communiquez aucun code secret ou code reçu par SMS.','طلب المرجع وقيد فوقاش توقفات البطاقة. ما تعطي لحد لا الكود السري لا كود الميساج.'],
      ['deposit','Confirmer la perte ou le vol','أكد الضياع ولا السرقة','Après une opposition téléphonique au CMI pour perte ou vol, confirmez par écrit à votre agence avec la déclaration de police. Vérifiez les consignes de votre banque.','إلا وقفتي البطاقة بالتيليفون مع مركز النقديات بسبب الضياع ولا السرقة، أكد كتابيا فالوكالة ومعاك تصريح الشرطة. راجع التعليمات ديال البنك.'],
      ['posting','Contrôler les débits','راجع العمليات','Comparez les dernières opérations avec vos achats. Signalez sans délai tout débit inconnu à votre banque.','قارن العمليات الأخيرة مع داكشي اللي شريتي. إلا بان شي اقتطاع ما عرفتيهش بلغ البنك دغيا.']
    ]
  },
  perte: {
    theme: 'papers', title: ['CNIE perdue ou volée', 'ضياع البطاقة الوطنية'], scope: ['Identité', 'الهوية'],
    subtitle: ['Signaler la disparition de la carte et préparer son remplacement.', 'صرّح بضياع لاكارط ولا السرقة ووجد طلب التعويض.'],
    url: 'https://www.identitenumerique.ma/faq.html', service: 'https://www.cnie.ma/', tags: 'perte vol portefeuille cin cnie duplicata da3t day3a tser9at bztam lbztam lkart carte lacarte ضاعت ليا لاكارط البزطام تسرقات البطاقة الوطنية ضاع',
    steps: [
      ['case','Signaler immédiatement la perte ou le vol','صرح بالضياع ولا السرقة دابا','Adressez-vous au commissariat, surtout si vous craignez un usage frauduleux de la carte. À l’étranger, contactez aussi le consulat marocain.','توجه للكوميسارية خصوصا إلا خفتي شي حد يستعمل البطاقة ديالك. إلا كنت فالخارج تاصل حتى بالقنصلية المغربية.'],
      ['receipt','Conserver la trace du signalement','خبي ما يثبت التصريح','Notez la date et le lieu du signalement. Conservez le document remis et demandez quelles démarches complémentaires sont nécessaires.','قيد النهار وفين صرّحتي. خبي الورقة اللي عطاوك وسول شنو باقي خاصك تدير.'],
      ['request','Demander le remplacement','طلب التعويض','Ouvrez les procédures sur cnie.ma, choisissez le cas de perte ou de vol et vérifiez les pièces avant votre déplacement.','دخل للمساطر فموقع البطاقة الوطنية واختار الضياع ولا السرقة وراجع شنو خاصك قبل ما تمشي.']
    ]
  },
  sim: {
    theme: 'daily', title: ['Téléphone perdu ou volé', 'ضياع التيليفون'], scope: ['Ligne mobile', 'الخط الهاتفي'],
    subtitle: ['Suspendre la ligne puis demander une nouvelle SIM avec le même numéro.', 'وقف الخط وطلب بوس جديدة بنفس النمرة.'],
    url: 'https://www.orange.ma/Assistance/Mobile-vole2', tags: 'vol perte suspendre recuperer bloquer ligne carte sim inwi orange iam maroc telecom jawal telephone portable da3 telephone puce portabl ضاع ليا تسرق الهاتف تيليفون بورتابل بوس شريحة انوي اتصالات المغرب اورنج',
    contacts: [
      ['Orange', '0663121121', 'https://www.orange.ma/Assistance/Mobile-vole2'],
      ['inwi', '0529000220', 'https://inwi.ma/fr/nous-contacter'],
      ['Maroc Telecom · Jawal', '0801000888', 'https://selfcare.iam.ma/Pages/FAQ.aspx'],
      ['Maroc Telecom · Forfait', '0801000777', 'https://selfcare.iam.ma/Pages/FAQ.aspx']
    ],
    steps: [
      ['method','Demander la suspension de la ligne','طلب توقيف الخط','Depuis un autre téléphone, contactez immédiatement votre opérateur. Précisez le numéro perdu et demandez une confirmation de suspension.','عيط دابا للشركة ديالك من تيليفون آخر. قول ليهم النمرة اللي ضاعت وطلب تأكيد توقيف الخط.'],
      ['rights','Vérifier les accès liés au téléphone','راجع الحسابات المرتبطة بالتيليفون','Si une application bancaire était accessible, prévenez la banque via son service officiel. La suspension de la SIM ne verrouille pas le téléphone.','إلا كان ممكن الدخول لتطبيق البنك، خبر البنك من القناة الرسمية. توقيف البوس ما كيسدش التيليفون.'],
      ['pickup','Récupérer le numéro','رجع النمرة','Demandez à votre opérateur les justificatifs et le tarif du remplacement. Avant de quitter l’agence, vérifiez que la nouvelle SIM fonctionne.','سول الشركة على الوثائق والثمن باش تبدل البوس. جرب الجديدة قبل ما تخرج من الوكالة.']
    ]
  },
  mediation: {
    theme: 'bank', title: ['Litige bancaire', 'مشكل مع البنك'], scope: ['Médiation', 'الوساطة'],
    subtitle: ['Préparer une réclamation bancaire et, si besoin, une demande de médiation.', 'وجد شكاية للبنك وإلا بقى المشكل شوف كيفاش تطلب الوساطة.'],
    url: 'https://cmmb.ma/wp-content/uploads/2025/01/3-RELATIONS-BANQUES-CLIENT-TRAITEMENT-DES-RECLAMATIONS.pdf', service: 'https://cmmb.ma/site-form/demandes_mediation_v2.php', tags: 'banque cmmb frais prélèvement débit crédit virement compte litige reclamation مع البنك اقتطاع تحويل فلوس حساب شكاية',
    steps: [
      ['facts','Isoler le problème','حدد المشكل','Relevez les dates, le montant et la référence de chaque opération concernée. Précisez ce que vous souhaitez obtenir.','قيد التاريخ والمبلغ والمرجع ديال كل عملية عندها علاقة بالمشكل وحدد شنو باغي.'],
      ['send','Saisir d’abord la banque','بدا بالبنك ديالك','Déposez une réclamation auprès de l’établissement concerné. Gardez l’accusé de réception, les justificatifs et la réponse.','دفع الشكاية للمؤسسة المعنية. خبي وصل الاستلام والوثائق والجواب.'],
      ['case','Vérifier les conditions de médiation','شوف شروط الوساطة','Si le problème persiste, vérifiez les délais et les conditions du Centre marocain de médiation bancaire dans le guide officiel.','إلا بقى المشكل شوف الآجال والشروط ديال المركز المغربي للوساطة البنكية فالدليل الرسمي.'],
      ['submit','Présenter la demande au CMMB','دفع طلب الوساطة','Identifiez l’établissement, décrivez le litige, chiffrez votre demande et joignez les échanges utiles sur le formulaire du Centre.','حدد المؤسسة وشرح الخلاف والمبلغ اللي كتطلب وزيد المراسلات المهمة فالاستمارة ديال المركز.']
    ]
  },
  assurance: {
    theme: 'bank', title: ['Réclamation assurance', 'شكاية التأمين'], scope: ['Assurances', 'التأمينات'],
    subtitle: ['Suivre un litige avec son assureur et saisir l’ACAPS si nécessaire.', 'تبع المشكل مع شركة التأمين وإلا احتاجيتي دفع الشكاية للهيئة.'],
    url: 'https://www.acaps.ma/fr/actualites/lacaps-met-en-service-sa-nouvelle-plateforme-numerique-de-traitement-des-reclamations', service: 'https://reclamation-assurance.acaps.ma/', tags: 'acaps litige assurance sinistre indemnisation assureur accident تأمين تعويض حادثة لاسورانس شكاية',
    steps: [
      ['papers','Réunir les références','جمع المراجع','Préparez la police d’assurance, le numéro de sinistre s’il existe et la chronologie des échanges.','وجد عقد التأمين ورقم الملف إلا كان ورتب المراسلات بالتاريخ.'],
      ['send','Réclamer auprès de l’assureur','تاصل بشركة التأمين','Exposez le désaccord à votre assureur. Conservez sa réponse et examinez le recours au Médiateur de l’Assurance si votre situation le permet.','شرح المشكل للشركة وخبي الجواب ديالها. شوف واش تقدر تلجأ لوسيط التأمين حسب الحالة ديالك.'],
      ['follow','Déposer ou suivre auprès de l’ACAPS','دفع ولا تبع فالهيئة','Si le différend persiste, utilisez la plateforme des réclamations assurance. Suivez un dossier existant sans le redéposer.','إلا بقى الخلاف دخل لمنصة الشكايات ديال التأمين. إلا سبق دفعتي الطلب تبعو بلا ما تعاود تدفع.']
    ]
  },
  mawiidi: {
    theme: 'daily', title: ['Rendez-vous à l’hôpital', 'موعد فالسبيطار'], scope: ['Santé', 'الصحة'],
    subtitle: ['Réserver, consulter ou annuler un rendez-vous dans un hôpital public sur Mawiidi.', 'خود موعد فالسبيطار العمومي وشوفو ولا لغيه فموعدي.'],
    url: 'https://www.mawiidi.ma/index.php?lang=fr&page=citoyen.Accueil', tags: 'hopital rdv consultation médecin mawiidi mawidi maw3id mo3id sbitar spitar si7a santé sante موعدي صحتي موعد سبيطار مستشفى طبيب الصحة',
    facts: [[['Gestion du rendez-vous', 'تدبير الموعد'], ['Code de réservation', 'كود الحجز']]],
    steps: [
      ['medical','Choisir la prestation','اختار الخدمة','Pour une consultation programmée, vérifiez l’hôpital et le service indiqués sur vos documents, puis cherchez la prestation proposée.','للموعد المبرمج شوف السبيطار والمصلحة اللي فالوراق ديالك وقلب على الخدمة المناسبة.'],
      ['time','Choisir le créneau','اختار الوقت','Consultez les disponibilités. Vérifiez le jour, l’heure et le lieu avant de vous identifier.','شوف المواعيد المتوفرة وتأكد من النهار والساعة والمكان قبل ما تعمر معلوماتك.'],
      ['submit','Confirmer la réservation','أكد الحجز','Remplissez le formulaire sur Mawiidi et confirmez. Conservez le code et l’heure exacte avec votre confirmation, hors de Daleel.','عمر الاستمارة فموعدي وأكد الحجز. خبي الكود والساعة بالضبط مع التأكيد عندك برا دليل.'],
      ['date','Gérer le rendez-vous','تبع الموعد','Gardez le jour ci-dessous. Pour consulter ou annuler le créneau, utilisez le code dans « Gérer mes rendez-vous » sur Mawiidi.','قيد النهار لتحت. باش تشوف الموعد ولا تلغيه دخل الكود فالخانة ديال تدبير المواعيد فموعدي.']
    ]
  },
  telecom: {
    theme: 'daily', title: ['Facture ou réseau', 'مشكل فالفاتورة ولا الريزو'], scope: ['Télécommunications', 'الاتصالات'],
    subtitle: ['Contester une facture ou signaler une panne persistante à son opérateur.', 'اعترض على الفاتورة ولا بلغ على مشكل مستمر فالشبكة.'],
    url: 'https://www.anrt.ma/infos-pratiques/ce-que-vous-devez-savoir/reclamations', tags: 'anrt adsl fibre internet connexion débit facture panne réseau iam inwi orange reclamation wifi cnx connexion الريزو الويفي انترنت الفاتورة فايبر صبيب شكاية',
    steps: [
      ['facts','Décrire l’écart','حدد المشكل','Notez la période, l’offre souscrite et le montant contesté. Pour une panne, relevez les jours, les heures et la zone touchée.','قيد الفترة والعرض والمبلغ اللي معترض عليه. إلا كان عطب كتب الأيام والسوايع والبلاصة فين كاين المشكل.'],
      ['send','Réclamer auprès de l’opérateur','دفع شكاية للشركة','Vérifiez les conditions et délais du contrat. Déposez la demande en agence ou adressez une lettre recommandée. Conservez une preuve.','شوف الشروط والآجال فالعقد. دفع الشكاية فالوكالة ولا صيفط رسالة مضمونة وخبي الوصل.'],
      ['follow','Examiner le recours','شوف فين تقدر تصعد الشكاية','Après avoir épuisé les recours de l’opérateur, consultez les voies prévues au contrat et les indications de l’ANRT. Joignez les réponses reçues.','من بعد ما تجرب طرق الشكاية عند الشركة راجع العقد وتعليمات الوكالة الوطنية لتقنين المواصلات. زيد الأجوبة اللي توصلتي بها.']
    ]
  },
  portabilite: {
    theme: 'daily', title: ['Garder son numéro', 'بدل الشركة وخلي النمرة'], scope: ['Télécommunications', 'الاتصالات'],
    subtitle: ['Changer d’opérateur mobile avec la portabilité du numéro.', 'بدل شركة الاتصالات وخلي عندك نفس النمرة.'],
    url: 'https://www.anrt.ma/infos-pratiques/comment-effectuer-une-demande-de-portabilite', tags: 'portabilité changement opérateur téléphone mobile maroc telecom iam orange inwi changer numéro sim rio nmera نمرة نقل الرقم الهاتف تبديل الشبكة',
    facts: [[['Demande de portage', 'طلب نقل الرقم'], ['Gratuite', 'فابور']], [['Interlocuteur', 'فين تمشي؟'], ['Nouvel opérateur', 'الشركة الجديدة']]],
    steps: [
      ['choices','Comparer les engagements','قارن الالتزامات','Relisez votre contrat actuel et vérifiez les frais éventuels liés à l’engagement avant de choisir une nouvelle offre.','راجع العقد الحالي وتأكد واش كاين شي مصاريف ديال الالتزام قبل ما تختار عرض جديد.'],
      ['request','Demander le portage','طلب نقل الرقم','Adressez la demande de portabilité au nouvel opérateur. Vérifiez le numéro et les informations du titulaire avant signature.','قدم طلب نقل الرقم للشركة الجديدة. تأكد من النمرة ومعلومات صاحب الخط قبل التوقيع.'],
      ['receipt','Garder le reçu','خبي الوصل','Obtenez l’accusé de réception. Demandez la date prévue de bascule et les instructions pour activer la nouvelle SIM.','خذ وصل الإيداع وسول على التاريخ المتوقع ديال التحويل وكيفاش تشغل البوس الجديدة.']
    ]
  },
  eblagh: {
    theme: 'daily', title: ['Signalement en ligne', 'التبليغ على محتوى مخالف'], scope: ['Internet', 'الإنترنت'],
    subtitle: ['Signaler une escroquerie ou un contenu illicite sur E-Blagh.', 'بلغ على النصب ولا المحتوى المخالف للقانون فمنصة إبلاغ.'],
    url: 'https://www.e-blagh.ma/reporting?lang=fr', tags: 'e-blagh eblagh signaler arnaque escroquerie harcèlement chantage fraude phishing internet police nassab نصب ابتزاز تشهير إبلاغ تبليغ احتيال',
    facts: [[['Intervention immédiate', 'تدخل عاجل'], ['Police · 19', 'الشرطة · 19']]],
    steps: [
      ['case','Évaluer l’urgence','شوف واش الأمر مستعجل','Si une intervention immédiate de la police est nécessaire, appelez le 19 sans attendre le traitement du formulaire.','إلا احتاجيتي تدخل الشرطة دابا عيط لـ19 بلا ما تسنى الجواب على الاستمارة.'],
      ['posting','Relever les faits','قيد شنو وقع','Notez la plateforme, l’adresse de la page si elle est disponible et la date. Évitez de télécharger ou de repartager le contenu.','قيد المنصة والرابط إلا كان متوفر والتاريخ. ما تنزلش المحتوى وما تعاودش تنشرو.'],
      ['send','Effectuer le signalement','بلغ فالمنصة','Choisissez la catégorie sur E-Blagh. Décrivez ce que vous avez constaté et suivez les indications du formulaire officiel.','اختار النوع فإبلاغ. شرح شنو شفتي وتبع الخطوات ديال الاستمارة الرسمية.']
    ]
  },
  cndp: {
    theme: 'daily', title: ['Données personnelles', 'المعطيات الشخصية'], scope: ['Vie privée', 'الخصوصية'],
    subtitle: ['Demander une rectification ou déposer une plainte auprès de la CNDP.', 'طلب تصحيح المعلومات ديالك ولا دفع شكاية للجنة الوطنية.'],
    url: 'https://www.cndp.ma/deposer-une-plainte/', tags: 'cndp spam prospection sms protection vie privée données personnelles rectification opposition plainte معطيات شخصية رسائل إشهارية خصوصية تصحيح شكاية',
    steps: [
      ['office','Identifier l’organisme','حدد الجهة','Relevez le nom de l’organisme, les données concernées et la date du problème. Conservez les messages utiles sans les publier.','قيد الجهة والمعلومات المعنية والتاريخ. خبي الميساجات المهمة بلا ما تنشرها.'],
      ['request','Formuler la demande','وضح الطلب','Selon la situation, demandez à l’organisme l’accès à vos données, leur rectification ou l’arrêt de l’utilisation contestée. Gardez une copie.','حسب الحالة طلب من الجهة تشوف المعلومات ديالك ولا تصححها ولا توقف الاستعمال اللي كتعترض عليه. خبي نسخة.'],
      ['send','Choisir le canal de plainte','اختار كيفاش تدفع الشكاية','Si vos droits ne sont pas respectés, la CNDP propose le dépôt en ligne, par courriel ou sur place. Préparez une chronologie et les réponses reçues.','إلا ما تحترموش الحقوق ديالك، تقدر تدفع للجنة فالموقع ولا بالإيميل ولا مباشرة. رتب الوقائع والأجوبة بالتاريخ.']
    ]
  },
  eid: {
    theme: 'daily', title: ['Identité numérique', 'هويتي الرقمية'], scope: ['Accès en ligne', 'الدخول للخدمات'],
    subtitle: ['Ajouter sa CNIE sur son téléphone avec Mon Identité Numérique.', 'زيد البطاقة الوطنية فالتيليفون بتطبيق هويتي الرقمية.'],
    url: 'https://www.identitenumerique.ma/faq.html', service: 'https://www.identitenumerique.ma/', tags: 'mon e-id eid e id nfc cnie identité numérique houwiyati application digitale تفعيل البطاقة هويتي الرقمية تطبيق',
    steps: [
      ['identity','Préparer le téléphone et la carte','وجد التيليفون والبطاقة','Suivez les liens de téléchargement du portail officiel. Vérifiez la compatibilité du téléphone avec la lecture de votre document.','تبع روابط التطبيق فالبوابة الرسمية. تأكد واش التيليفون يقدر يقرا الوثيقة ديالك.'],
      ['login','Ajouter la carte','زيد البطاقة','Dans l’application, choisissez le type de document puis suivez les instructions de lecture. Vous pouvez renseigner votre e-mail ou votre numéro.','اختار نوع الوثيقة فالتطبيق وتبع تعليمات القراءة. تقدر تزيد الإيميل ولا النمرة ديالك.'],
      ['fingerprints','Terminer la vérification','كمل التحقق','Pour le contrôle du visage, choisissez un éclairage uniforme. Vérifiez ensuite le nom du service et les autorisations demandées à chaque connexion.','للتحقق من الوجه اختار بلاصة الضو فيها متساوي. فكل دخول شوف سميت الخدمة والصلاحيات اللي كاتطلب.']
    ]
  },
  timbre: {
    theme: 'papers', title: ['E-timbre du passeport', 'تمبر الباسبور'], scope: ['Paiement en ligne', 'الخلاص أونلاين'],
    subtitle: ['Obtenir le code à utiliser sur le formulaire de demande de passeport.', 'خذ الكود اللي كتحتاج فاستمارة طلب الباسبور.'],
    url: 'https://www.passeport.ma/Home/EtimbreEnligne', tags: 'e timbre etimbre passeport acheter code tanbr tambre timbri تمبر تنبر باسبور جواز السفر كود',
    facts: [[['Code', 'الكود'], ['16 chiffres', '16 رقم']]],
    steps: [
      ['form','Partir de passeport.ma','بدا من موقع الباسبور','Depuis la rubrique d’achat de l’e-timbre, ouvrez le lien proposé par le portail officiel.','دخل لخانة شراء التمبر الإلكتروني واستعمل الرابط اللي حاط الموقع الرسمي.'],
      ['pay','Contrôler le paiement','راجع الخلاص','Vérifiez le type de timbre, les coordonnées et le montant avant de payer. Conservez le justificatif, surtout si le code tarde à arriver.','تأكد من نوع التمبر ومعلومات التواصل والثمن قبل ما تخلص. خبي الوصل خصوصا إلا تأخر الكود.'],
      ['receipt','Reporter les 16 chiffres','نقل 16 رقم','Vérifiez que vous avez le code e-timbre et non la référence bancaire. Utilisez-le uniquement sur la demande officielle.','تأكد بلي عندك كود التمبر وماشي مرجع البنك. استعملو غير فالطلب الرسمي.']
    ]
  },
  mineur: {
    theme: 'papers', title: ['Passeport d’un enfant', 'باسبور القاصر'], scope: ['Dépôt au Maroc', 'الطلب فالمغرب'],
    subtitle: ['Préparer une première demande pour un mineur selon son âge.', 'وجد أول طلب ديال الباسبور لولدك ولا بنتك على حساب السن.'],
    url: 'https://www.passeport.ma/Home/PiecesAuMaroc?typePasseport=bio', service: 'https://www.passeport.ma/FormDemande/FormDemande', tags: 'passeport baspor passport mineur enfant bebe bébé nourrisson 12 ans wldi bnti بنتي ولدي قاصر طفل رضيع دراري جواز السفر',
    steps: [
      ['form','Signer la demande','وقع الطلب','Un parent ou, à défaut, le représentant légal remplit, date et signe la demande avec un e-timbre à 16 chiffres.','الأب ولا الأم، وإلا الممثل القانوني، كيعمر الطلب وكيدير التاريخ وكيوقّع باستعمال تمبر إلكتروني ديال 16 رقم.'],
      ['identity','Choisir les pièces selon l’âge','وجد الوثائق حسب السن','Dès 12 ans, copie de la CNIE valide du mineur. Avant 12 ans, extrait ou copie intégrale de naissance de moins de trois mois, ou copie du livret de famille avec présentation du livret.','من 12 عام، نسخة من البطاقة الوطنية الصالحة ديال القاصر. قبل 12 عام، عقد الازدياد ولا نسخة كاملة ما فاتوش 3 شهور، ولا نسخة من كناش الحالة المدنية مع إظهار الأصل.'],
      ['place','Vérifier la résidence','راجع السكن','Avant 12 ans, si l’enfant ne vit pas avec ses parents ou son représentant légal, ajoutez une preuve de résidence de moins de trois mois.','إلا كان أقل من 12 عام وما ساكنش مع الوالدين ولا الممثل القانوني، زيد ما يثبت السكن ما فاتوش 3 شهور.'],
      ['authority','Justifier la représentation','ثبت النيابة','Préparez une copie de la CNIE des parents marocains. Pour un parent étranger, copie de la carte d’immatriculation au Maroc ou du passeport valide. Un autre représentant justifie son identité et sa qualité.','وجد نسخة من البطاقة ديال الوالدين المغاربة. للأب ولا الأم الأجانب نسخة من بطاقة التسجيل فالمغرب ولا باسبور صالح. أي ممثل آخر يثبت الهوية والصفة ديالو.'],
      ['photo','Joindre la photo','زيد التصويرة','Photo récente de face, 35 × 45 mm, traits visibles, fond bleu clair, blanc ou gris clair. Pour un renouvellement ou une perte, consultez les pièces supplémentaires sur le portail.','تصويرة جديدة من القدام، 35 × 45 ملم، الوجه باين والخلفية زرقا فاتحة ولا بيضا ولا رمادية فاتحة. للتجديد ولا الضياع راجع الوثائق الزايدة فالموقع.']
    ]
  },
  cpge: {
    theme: 'school', title: ['Classes préparatoires', 'الأقسام التحضيرية'], scope: ['Après le bac', 'من بعد الباك'],
    subtitle: ['Candidater aux CPGE publiques avec un baccalauréat marocain.', 'دفع للأقسام التحضيرية العمومية بالباك المغربي.'],
    url: 'https://www.cpge.ac.ma/cpgepages/cont/accescpgepublics.aspx', service: 'https://www.cpge.ac.ma/', tags: 'cpge prépa classes préparatoires grandes écoles mpsi pcsi ect ta7diriya الأقسام التحضيرية تحضيرية بريبا',
    steps: [
      ['posting','Lire la circulaire de votre année','قرا المذكرة ديال عامك','Pour la voie du bac marocain, vérifiez l’année du diplôme, la limite d’âge, la série et les éventuelles conditions de mention.','إلا عندك باك مغربي شوف سنة الباك والسن المطلوب والشعبة واش خاص شي ميزة.'],
      ['account','Activer son accès Massar','فعل مسار','Vérifiez votre connexion à Moutamadris avant l’ouverture des candidatures. Utilisez la rubrique CPGE indiquée dans le guide annuel.','جرب الدخول لمتمدرس قبل ما يتحل الترشيح. دخل لخانة الأقسام التحضيرية اللي فدليل هاد العام.'],
      ['choices','Relire les choix','راجع الاختيارات','Vérifiez les filières accessibles avec votre série et les centres proposés. Relisez les choix avant validation et conservez la confirmation.','شوف الشعب اللي تقدر تدفع ليها حسب الباك والمراكز المقترحة. راجع الاختيارات قبل التأكيد وخبي الوصل.'],
      ['date','Suivre les listes','تبع اللوائح','Notez la date des résultats et les délais d’inscription de votre liste. Consultez les instructions du centre en cas d’admission.','قيد تاريخ النتائج وآجال التسجيل ديال اللائحة ديالك. إلا تقبلتي شوف تعليمات المركز.']
    ]
  },
  baclibre: {
    theme: 'school', title: ['Bac libre', 'الباك الحر'], scope: ['Examens', 'الامتحانات'],
    subtitle: ['Préparer une candidature individuelle au baccalauréat.', 'وجد الترشيح ديالك لاجتياز الباك كمترشح حر.'],
    url: 'https://www.men.gov.ma/index.php/Annonces041026_01', service: 'https://candidaturesbac.men.gov.ma/', tags: 'bac libre candidat libre candidature baccalauréat bac 7or l7or lbac bac hor الباك حر باك احرار الترشيح أحرار باكالوريا',
    facts: [[['Calendrier', 'التواريخ'], ['Selon la session', 'حسب الدورة']]],
    steps: [
      ['entry','Vérifier la session','تأكد من الدورة','Consultez le communiqué du ministère pour la session visée. Vérifiez les conditions liées à votre scolarité, aux tentatives précédentes et à la filière.','قرا بلاغ الوزارة ديال الدورة اللي باغي. راجع شروط المستوى الدراسي والمحاولات السابقة والشعبة.'],
      ['login','Préparer son accès','وجد الدخول','Suivez les instructions d’identification du portail des candidatures. Gardez votre CNIE et le téléphone utilisé pour l’identité numérique à portée de main.','تبع تعليمات الدخول لبوابة الترشيحات. وجد البطاقة الوطنية والتيليفون اللي فيه هويتي الرقمية.'],
      ['apply','Valider le dossier','أكد الملف','Vérifiez l’académie et les options choisies. Joignez les documents demandés pour votre situation et assurez-vous que la candidature est validée.','راجع الأكاديمية والاختيارات. زيد الوثائق المطلوبة حسب حالتك وتأكد بلي الترشيح تأكد فالمنصة.'],
      ['decision','Vérifier le statut','تبع النتيجة','Gardez votre référence et vérifiez les listes et le calendrier de réclamation publiés pour la session.','خبي المرجع ديالك وشوف اللوائح وفترة الشكايات المعلنة لهاد الدورة.']
    ]
  },
  jawaz: {
    theme: 'road', title: ['Recharger Jawaz', 'تعبئة جواز'], scope: ['Autoroutes', 'الطريق السيار'],
    subtitle: ['Approvisionner le pass de télépéage avant de prendre la route.', 'عمر جواز ديال الپياج قبل ما تشد الطريق.'],
    url: 'https://www.adm.co.ma/fr/faq/comment-recharger-mon-pass-jawaz', service: 'https://www.jawaz.ma/', tags: 'jawaz pass recharge télépéage adm autoroute péage jawaz jawaz.ma جواز لوطوروت تعبئة البياج',
    steps: [
      ['registration','Retrouver le numéro du pass','قلب على رقم جواز','Repérez le numéro du pass à recharger. Si vous avez plusieurs véhicules, comparez le numéro avant de continuer.','شوف النمرة ديال جواز اللي باغي تعمر. إلا عندك كثر من طوموبيل راجع النمرة قبل ما تكمل.'],
      ['method','Choisir un point de recharge','اختار طريقة التعبئة','Utilisez Jawaz, une agence ADM ou un partenaire bancaire ou de paiement figurant dans la liste d’ADM.','عمر فموقع جواز ولا وكالة الطرق السيارة ولا من عند شريك بنكي ولا ديال الأداء فاللائحة الرسمية.'],
      ['payment','Vérifier la recharge','تأكد من التعبئة','Vérifiez le numéro et le montant avant validation. Conservez la preuve et contrôlez le solde avant de relancer une opération.','راجع النمرة والمبلغ قبل التأكيد. خبي الوصل وتأكد من الرصيد قبل ما تعاود شي عملية.']
    ]
  },
  cadastre: {
    theme: 'rights', title: ['Plan cadastral', 'التصميم العقاري'], scope: ['Cadastre', 'المسح العقاري'],
    subtitle: ['Commander le plan d’un titre foncier en ligne sur l’ANCFCC.', 'طلب التصميم ديال الرسم العقاري أونلاين.'],
    url: 'https://www.ancfcc.gov.ma/Plancadastralpage', tags: 'ancfcc plan cadastral cadastre titre foncier terrain dessin parcelle بلان تصميم الرسم العقاري أرض المسح العقاري',
    steps: [
      ['format','Vérifier le format demandé','تأكد من الشكل المطلوب','Demandez au destinataire le format du plan et le nombre d’exemplaires nécessaires.','سول الجهة اللي طلبات التصميم على القياس والعدد ديال النسخ.'],
      ['office','Identifier le titre','حدد الرسم العقاري','Sélectionnez le cadastre et le type de titre. Recopiez le numéro et l’indice, y compris l’indice spécial s’il figure sur votre titre.','اختار مصلحة المسح ونوع الرسم. نقل الرقم والرمز وحتى الرمز الخاص إلا كان فالرسم ديالك.'],
      ['submit','Vérifier le récapitulatif','راجع الملخص','Ajoutez le titre à la commande. Relisez la liste des titres, le format, les quantités et vos coordonnées avant de poursuivre.','زيد الرسم للطلب. راجع لائحة الرسوم والقياس وعدد النسخ ومعلومات التواصل قبل ما تكمل.'],
      ['track','Suivre la livraison','تبع الوثيقة','Gardez la référence et utilisez les fonctions de suivi et de vérification du plan cadastral depuis l’accueil de l’ANCFCC.','خبي المرجع واستعمل التتبع والتحقق ديال التصميم العقاري فالصفحة الرئيسية ديال الوكالة.']
    ]
  },
  mohafadati: {
    theme: 'rights', title: ['Alertes Mohafadati', 'تنبيهات محافظتي'], scope: ['Suivi foncier', 'تتبع العقار'],
    subtitle: ['Être averti des inscriptions effectuées sur son titre foncier.', 'توصّل بتنبيه على التقييدات اللي كتدار فالرسم العقاري ديالك.'],
    url: 'https://www.ancfcc.gov.ma/Conditions/conditions-generales-utilisation-Ar.html', service: 'https://www.ancfcc.gov.ma/', tags: 'ancfcc mohafadati mouhafadati notification alerte sms terrain foncier propriétaire محافظتي تنبيه عقار تقييد رسم عقاري',
    facts: [[['Alertes', 'التنبيهات'], ['SMS au Maroc et e-mail', 'ميساج فالمغرب وإيميل']]],
    steps: [
      ['rights','Vérifier les conditions','شوف الشروط','Sur l’accueil de l’ANCFCC, ouvrez Mohafadati pour les propriétaires. Consultez les conditions et téléchargez le formulaire indiqué.','فموقع الوكالة اختار محافظتي الخاصة بالملاك. قرا الشروط ونزل الاستمارة المطلوبة.'],
      ['register','Vérifier les coordonnées','راجع معلومات التواصل','Préparez les références de vos titres, un numéro mobile au Maroc et un e-mail que vous consultez. Suivez les consignes de validation.','وجد مراجع الرسوم ورقم تيليفون فالمغرب وإيميل كتستعملو. تبع تعليمات التأكيد.'],
      ['update','Garder les alertes actives','خلي التنبيهات خدامة','Si votre numéro ou votre e-mail change, suivez la procédure de mise à jour. Contactez la conservation concernée pour toute inscription inconnue.','إلا بدلتي النمرة ولا الإيميل تبع طريقة التحيين. إلا جاك تنبيه بتقييد ما عرفتيهش تاصل بالمحافظة المعنية.']
    ]
  }
};
for (const [id, guide] of Object.entries(services)) guides[id] = { review: decemberReview, ...guide };
