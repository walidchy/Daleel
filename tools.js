// Dates and calculators. Texts come in pairs: French first, Darija second.
const months = [
  ['janvier', 'يناير'], ['février', 'فبراير'], ['mars', 'مارس'], ['avril', 'أبريل'], ['mai', 'ماي'], ['juin', 'يونيو'],
  ['juillet', 'يوليوز'], ['août', 'غشت'], ['septembre', 'شتنبر'], ['octobre', 'أكتوبر'], ['novembre', 'نونبر'], ['décembre', 'دجنبر']
];
const grouped = amount => String(Math.round(amount)).replace(/\B(?=(\d{3})+$)/g, '\u202f');
const money = amount => [grouped(amount) + '\u00a0DH', grouped(amount) + '\u00a0درهم'];

// Annual tax on vehicles, article 262 of the tax code: petrol and diesel for each band of fiscal horsepower.
const vignetteScale = [[350, 700], [650, 1500], [3000, 6000], [8000, 20000]];

/** Tax and late surcharge in dirhams: 15 % for the first month, 0.5 % for each further month, never under 100 DH. */
function vignette(power, fuel, month) {
  const tax = fuel === 'clean' ? 0 : vignetteScale[power][fuel === 'diesel' ? 1 : 0];
  const late = tax && month > 1 ? Math.max(100, Math.round(tax * (150 + 5 * (month - 2)) / 1000)) : 0;
  return { tax, late, total: tax + late };
}

/** Income tax of an auto-entrepreneur on what was cashed in one year. */
function turnover(activity, cashed) {
  const [rate, ceiling] = activity === 'services' ? [.01, 200000] : [.005, 500000];
  return { tax: cashed * rate, ceiling, left: ceiling - cashed };
}

/** Daam Sakane pays by price: up to 300 000 DH, then up to 700 000 DH, nothing above. */
const housingAid = price => price <= 300000 ? 100000 : price <= 700000 ? 70000 : 0;

// A calculator lists its fields and answers with a large value, a sentence and, where it helps, a share to draw.
// A field with choices becomes a menu. A field with a number holds an amount in dirhams.
const tools = {
  vignette: {
    title: ['Combien allez-vous payer ?', 'شحال غتخلص؟'],
    fields: {
      power: [['Puissance fiscale', 'القوة الجبائية'], { 0: ['Moins de 8 CV', 'أقل من 8'], 1: ['8 à 10 CV', 'من 8 حتى 10'], 2: ['11 à 14 CV', 'من 11 حتى 14'], 3: ['15 CV et plus', '15 وما فوق'] }],
      fuel: [['Carburant', 'الوقود'], { petrol: ['Essence', 'ليسانس'], diesel: ['Diesel', 'مازوط'], clean: ['Électrique ou hybride', 'كهربائية ولا هجينة'] }],
      month: [['Mois du paiement', 'شهر الخلاص'], Object.fromEntries(months.map((name, i) => [i + 1, name]))]
    },
    answer({ power, fuel, month }) {
      const { tax, late, total } = vignette(+power, fuel, +month);
      if (!tax) return { value: money(0), text: ['Ce véhicule est exonéré.', 'هاد الطوموبيل معفية.'] };
      if (!late) return { value: money(total), text: ['À payer au plus tard le 31 janvier.', 'خاص الخلاص قبل ما يسالي 31 يناير.'] };
      return { value: money(total), text: [`${money(tax)[0]} de taxe et ${money(late)[0]} de majoration pour le retard.`, `${money(tax)[1]} ديال الضريبة و ${money(late)[1]} ديال التعطيل.`] };
    }
  },
  turnover: {
    title: ['Combien d’impôt sur l’année ?', 'شحال ديال الضريبة فالعام؟'],
    fields: {
      activity: [['Activité', 'النشاط'], { services: ['Services', 'الخدمات'], trade: ['Commerce, industrie ou artisanat', 'التجارة، الصناعة ولا الصناعة التقليدية'] }],
      cashed: [['Encaissé dans l’année (DH)', 'اللي دخل فالعام (درهم)'], 120000]
    },
    answer({ activity, cashed }) {
      const { tax, ceiling, left } = turnover(activity, +cashed), limit = money(ceiling);
      if (left < 0) return { share: 1, value: ['Plafond dépassé', 'فتتي السقف'], text: [`Le statut est prévu pour ${limit[0]} par an au plus dans cette activité.`, `هاد النظام محدود ف ${limit[1]} فالعام لهاد النشاط.`] };
      return { share: +cashed / ceiling, value: money(tax), text: [`Encore ${money(left)[0]} avant le plafond de ${limit[0]}.`, `باقي ليك ${money(left)[1]} قبل السقف ديال ${limit[1]}.`] };
    }
  },
  housing: {
    title: ['Quelle aide pour ce logement ?', 'شحال ديال الدعم لهاد الدار؟'],
    fields: { price: [['Prix de vente (DH)', 'ثمن البيع (درهم)'], 280000] },
    answer({ price }) {
      const aid = housingAid(+price);
      if (!aid) return { share: 1, value: ['Pas d’aide', 'ما كاينش الدعم'], text: ['Le programme s’arrête à 700 000 DH, toutes taxes comprises.', 'البرنامج كيوقف ف700 000 درهم بالضريبة.'] };
      return { share: aid / Math.max(+price, aid), value: money(aid), text: [`Il reste ${money(Math.max(0, price - aid))[0]} à financer, sans compter les frais.`, `باقي ${money(Math.max(0, price - aid))[1]} خاصك توجدها، بلا المصاريف.`] };
    }
  }
};

// Dates travel as yyyy-mm-dd, without a time, so that no time zone can move them by a day.
const isoDate = date => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
const isDate = value => /^\d{4}-\d\d-\d\d$/.test(value) && !Number.isNaN(Date.parse(value));
const daysUntil = (value, today = isoDate(new Date())) => Math.round((Date.parse(value) - Date.parse(today)) / 864e5);

function longDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return [`${day === 1 ? '1er' : day} ${months[month - 1][0]} ${year}`, `${day} ${months[month - 1][1]} ${year}`];
}

/** How far away a date is, in words. */
function distance(days) {
  const count = Math.abs(days);
  const arabic = count === 1 ? 'يوم' : count === 2 ? 'يوماين' : count < 11 ? count + ' أيام' : count + ' يوم';
  if (!days) return ['Aujourd’hui', 'اليوم'];
  if (days === 1) return ['Demain', 'غدا'];
  if (days > 0) return [`Dans ${count} jours`, `باقي ${arabic}`];
  return [`Passée depuis ${count} jour${count > 1 ? 's' : ''}`, `دازت هادي ${arabic}`];
}

/** The next time a yearly deadline comes round, today included. */
function nextYearly([month, day], today = isoDate(new Date())) {
  const inYear = year => [year, month, day].map(part => String(part).padStart(2, '0')).join('-');
  const year = +today.slice(0, 4);
  return inYear(year) >= today ? inYear(year) : inYear(year + 1);
}

/** An iCalendar file with one all-day event and two reminders. */
function calendarFile({ id, date, title, text, url, yearly }, now = new Date()) {
  const compact = value => value.replaceAll('-', '');
  const escape = value => value.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
  const after = new Date(Date.parse(date) + 864e5).toISOString().slice(0, 10);
  const days = daysUntil(date, isoDate(now));
  const early = yearly ? [21, 3] : days > 365 ? [180, 30] : [7, 1];
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Daleel//Guide//FR', 'BEGIN:VEVENT',
    `UID:${id}-${compact(date)}@daleel`, `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${compact(date)}`, `DTEND;VALUE=DATE:${compact(after)}`,
    ...(yearly ? ['RRULE:FREQ=YEARLY'] : []),
    'SUMMARY:' + escape(title), 'DESCRIPTION:' + escape(text), 'URL:' + url, 'TRANSP:TRANSPARENT',
    ...early.flatMap(lead => ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + escape(title), `TRIGGER:-P${lead}D`, 'END:VALARM']),
    'END:VEVENT', 'END:VCALENDAR'
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Calendars expect at most 75 bytes on a line. A longer one continues after a space. */
function fold(line) {
  const size = text => new TextEncoder().encode(text).length;
  let out = '', length = 0;
  for (const letter of line) {
    if (length + size(letter) > 74) { out += '\r\n '; length = 1; }
    out += letter;
    length += size(letter);
  }
  return out;
}
