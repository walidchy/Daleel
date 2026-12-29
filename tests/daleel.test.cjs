const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const types = { html:'text/html', css:'text/css', js:'text/javascript', svg:'image/svg+xml', png:'image/png', ico:'image/x-icon', woff2:'font/woff2', webmanifest:'application/manifest+json' };
let app;
let browser;

// A static host that answers unknown addresses with 404.html, as the public one does.
const server = http.createServer((req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html';
  const type = types[/^(?:fonts\/)?[a-z0-9-]+\.([a-z0-9]+)$/.exec(name)?.[1]];
  const known = type && fs.existsSync(path.join(root, name));
  res.writeHead(known ? 200 : 404, {'Content-Type': known ? type : 'text/html'});
  res.end(fs.readFileSync(path.join(root, known ? name : '404.html')));
});
before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  app = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => {
  await browser?.close();
  server.close();
});

// The directory is drawn on the hash change, after the click has returned.
async function home(page) {
  await page.click('#back');
  await page.waitForFunction(() => !document.body.dataset.guide && document.querySelector('.tile'));
}
async function open(t, setup) {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  if (setup) await page.addInitScript(setup);
  await page.goto(app+'#passport');
  return page;
}

test('all eight situations in French and Darija at phone width', async t => {
  const page = await open(t);
  await page.setViewportSize({ width: 320, height: 740 });
  for (const lang of ['fr', 'ary']) {
    const french = lang === 'fr';
    assert.equal(await page.getAttribute('html', 'lang'), lang);
    assert.equal(await page.getAttribute('html', 'dir'), french ? 'ltr' : 'rtl');
    for (const guardian of ['adult', 'protected']) {
      await page.selectOption('#guardian', guardian);
      for (const kind of ['first', 'renew', 'local', 'abroad']) {
        await page.selectOption('#kind', kind);
        const total = 3 + Number(guardian === 'protected') + Number(kind !== 'first');
        assert.equal(await page.locator('#items input').count(), total);
        assert.equal(await page.textContent('#count'), '0 / ' + total);
        const list = await page.innerText('#items');
        assert.equal(list.includes(french ? 'Représentation légale' : 'النيابة القانونية'), guardian === 'protected');
        assert.equal(list.includes(french ? 'Ancien passeport' : 'الباسبور القديم\n'), kind === 'renew');
        assert.equal(list.includes(french ? 'gendarmerie' : 'الدرك'), kind === 'local');
        assert.equal(list.includes(french ? 'consulat' : 'القنصلية'), kind === 'abroad');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
      }
    }
    await page.click('#language');
  }
});

test('checkmarks survive reloads and language changes, reset affects only the active list', async t => {
  const page = await open(t);
  await page.locator('#items input').nth(0).check();
  await page.selectOption('#kind', 'renew');
  assert.equal(await page.textContent('#count'), '0 / 4');
  await page.locator('#items input').nth(1).check();
  await page.selectOption('#guardian', 'protected');
  assert.equal(await page.textContent('#count'), '0 / 5');
  await page.selectOption('#guardian', 'adult');
  await page.click('#language');
  await page.reload();
  assert.equal(await page.getAttribute('html', 'dir'), 'rtl');
  assert.equal(await page.textContent('#count'), '1 / 4');
  assert.ok(await page.locator('#items input').nth(1).isChecked());
  page.once('dialog', dialog => dialog.dismiss());
  await page.click('#reset');
  assert.equal(await page.textContent('#count'), '1 / 4');
  page.once('dialog', dialog => dialog.accept());
  await page.click('#reset');
  assert.equal(await page.textContent('#count'), '0 / 4');
  await page.selectOption('#kind', 'first');
  assert.equal(await page.textContent('#count'), '1 / 3');
});

test('filter keeps keyboard focus on the next item and shows completion', async t => {
  const page = await open(t);
  await page.click('#remaining');
  await page.locator('#items input').first().focus();
  for (const left of [2, 1, 0]) {
    await page.keyboard.press('Space');
    assert.equal(await page.locator('#items input:visible').count(), left);
    assert.equal(await page.textContent('#left'), String(left));
  }
  assert.ok(await page.isVisible('#done'));
  assert.ok(await page.isVisible('#all:focus'));
  await page.click('#all');
  assert.equal(await page.locator('#items input:visible:checked').count(), 3);
});

test('copy and one-page A4 print retain the whole list, profile and source in either language', async t => {
  const page = await open(t, () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: text => { window.copied = text; } } });
  });
  await page.selectOption('#kind', 'abroad');
  await page.selectOption('#guardian', 'protected');
  await page.locator('#items input').first().check();
  await page.click('#remaining');
  for (const french of [true, false]) {
    assert.equal(await page.locator('#items label:visible').count(), 4);
    await page.click('#copy');
    const text = await page.evaluate(() => window.copied);
    assert.match(text, french ? /Perte ou vol à l’étranger · Adulte sous tutelle/ : /ضاع ولا تسرق خارج المغرب · شخص بالغ تحت الوصاية/);
    assert.equal(text.match(/^\[ \]/gm).length, 4);
    assert.equal(text.match(/^\[x\]/gm).length, 1);
    assert.ok(text.includes('https://www.passeport.ma/Home/PiecesAuMaroc'));
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('#items label:visible').count(), 5);
    assert.ok(await page.isVisible('#profile-print'));
    assert.ok(await page.isVisible('footer [data-key=notice]'));
    const pdf = await page.pdf({ format: 'A4' });
    assert.equal(pdf.toString('latin1').match(/\/Type \/Page\b/g).length, 1);
    await page.emulateMedia({ media: 'screen' });
    await page.click('#language');
  }
});

test('blocked storage and clipboard leave a usable checklist', async t => {
  const page = await open(t, () => {
    Object.defineProperty(window, 'localStorage', { get() { throw Error('Blocked'); } });
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
    document.execCommand = () => { throw Error('Blocked'); };
  });
  await page.locator('#items input').first().check();
  assert.equal(await page.textContent('#count'), '1 / 3');
  assert.match(await page.textContent('#storage'), /indisponible/);
  await page.click('#copy');
  assert.match(await page.textContent('#copy'), /indisponible/);
  assert.equal(await page.locator('textarea:not(#draft-form textarea)').count(), 0);
});

test('two tabs share changes and keep different situations separate', async t => {
  const first = await open(t);
  const second = await first.context().newPage();
  second.setDefaultTimeout(4000);
  await second.goto(app+'#passport');
  await first.check('input[value=form]');
  await second.waitForSelector('input[value=form]:checked');
  await second.selectOption('#kind','renew');
  await second.check('input[value=previous]');
  await first.check('input[value=photo]');
  await first.selectOption('#kind','renew');
  assert.ok(await first.isChecked('input[value=previous]'));
  await second.selectOption('#kind','first');
  assert.equal(await second.textContent('#count'), '2 / 3');
});

test('reload offline and export the complete Darija list without a connection', {timeout:15000}, async t => {
  const p = await open(t);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await p.click('#language');
  await p.check('input[value=photo]');
  await p.context().setOffline(true);
  await p.reload();
  assert.ok(await p.isVisible('#offline'));
  assert.equal(await p.textContent('#count'),'1 / 3');
  await p.click('#remaining');
  const down = p.waitForEvent('download');
  await p.click('#download');
  const file = await down;
  assert.equal(file.suggestedFilename(),'daleel-ary.txt');
  const body = fs.readFileSync(await file.path(),'utf8');
  assert.ok(body.includes('[x] تصويرة'));
  assert.ok(body.includes('\u206635 × 45\u2069'));
  assert.ok(body.includes('passeport.ma/Home/PiecesAuMaroc'));
  await home(p);
  await p.click('[href="#concours"]');
  await p.reload();
  assert.ok(await p.isVisible('#offline'));
  assert.match(await p.textContent('h1'), /مباريات/);
  assert.match(await p.textContent('footer'), /مستقل/);
});

test('directory search in both languages and independent progress across all guides', async t => {
  const p = await open(t);
  await p.setViewportSize({width:320,height:780});
  await home(p);
  const links = await p.locator('.tile').evaluateAll(nodes => nodes.map(n => n.hash));
  assert.equal(links.length,50);
  for (const term of ['قطار','train']) {
    await p.fill('#query',term);
    assert.equal(await p.locator('.tile:visible').getAttribute('href'),'#train');
  }
  await p.fill('#query','');
  for (const link of links) {
    await p.click('a[href="'+link+'"]');
    await p.waitForSelector('#items input');
    assert.equal(await p.locator('#items input:checked').count(),0);
    await p.locator('#items input').first().check();
    await p.click('#language');
    assert.equal(await p.locator('#items input:checked').count(),1);
    assert.ok((await p.getAttribute('.source a','href')).startsWith('https://'));
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320,link);
    await home(p);
    await p.waitForSelector('.tile[href="'+link+'"] b');
  }
  await p.click('[href="#train"]');
  await p.reload();
  assert.equal(await p.textContent('#count'),'1 / 3');
  assert.equal(await p.getAttribute('.primary','href'),'https://www.oncf-voyages.ma/');
});

test('a door opens with each finished step and shows it in the directory', async t => {
  const p = await open(t);
  const share = selector => p.locator(selector).evaluate(door => Number(door.style.getPropertyValue('--open')));
  assert.equal(await share('#doorway .door'),0);
  await p.check('input[value=form]');
  assert.equal((await share('#doorway .door')).toFixed(2),'0.33');
  await p.check('input[value=identity]');
  await p.check('input[value=photo]');
  assert.equal(await share('#doorway .door'),1);
  assert.match(await p.textContent('#done'),/La porte est ouverte/);
  await home(p);
  assert.equal(await share('.tile[href="#passport"] .door'),1);
  assert.equal(await p.textContent('.tile[href="#passport"] b'),'Liste complétée');
  assert.equal(await share('.tile[href="#train"] .door'),0);
});

test('every step has a picture, both titles and a way back from a wrong address', async t => {
  const p = await open(t);
  for (const slug of await p.evaluate(() => Object.keys(guides))) {
    await p.goto(app+'#'+slug);
    await p.waitForFunction(slug => document.body.dataset.guide === slug,slug);
    assert.ok(await p.locator('#items use').evaluateAll(uses => uses.length && uses.every(use => document.querySelector(use.getAttribute('href')))),slug);
    assert.equal(await p.getAttribute('#other-title','lang'),'ary');
    assert.ok((await p.textContent('#other-title')).trim());
  }
  await p.goto(app+'#unknown');
  await p.waitForFunction(() => !document.body.dataset.guide);
  assert.match(await p.textContent('#lost'),/n’existe pas/);
  assert.equal(await p.locator('.tile:visible').count(),50);
  await p.fill('#query','boraq');
  await p.press('#query','Enter');
  await p.waitForFunction(() => document.body.dataset.guide === 'train');
});

test('a theme narrows the street and a search ignores it', async t => {
  const p = await open(t);
  await home(p);
  await p.click('#themes button[value=road]');
  const road = await p.locator('.tile:visible').evaluateAll(nodes => nodes.map(n => n.hash).sort());
  assert.deepEqual(road, ['#autoroute', '#infractions', '#jawaz', '#mutation', '#permis', '#train', '#vignette', '#vol']);
  assert.equal(await p.getAttribute('#themes [aria-pressed=true]', 'value'), 'road');
  await p.fill('#query', 'passeport marocain');
  assert.equal(await p.locator('.tile:visible').getAttribute('href'), '#passport');
  assert.equal(await p.getAttribute('#themes [aria-pressed=true]', 'value'), 'every');
  await p.fill('#query', '');
  assert.equal(await p.locator('.tile:visible').count(), 50);
});

test('a calculator answers and keeps its values across languages', async t => {
  const p = await open(t);
  await p.goto(app + '#vignette');
  await p.waitForSelector('#tool:not([hidden])');
  assert.match(await p.textContent('#sum'), /350/);
  await p.selectOption('select[name=power]', '2');
  await p.selectOption('select[name=fuel]', 'diesel');
  assert.match(await p.textContent('#sum'), /6[\s\u202f]?000/);
  await p.selectOption('select[name=month]', '3');
  assert.match(await p.textContent('#sum-text'), /majoration/);
  await p.selectOption('select[name=fuel]', 'clean');
  assert.match(await p.textContent('#sum-text'), /exonéré/);
  await p.click('#language');
  assert.equal(await p.getAttribute('select[name=power]', 'dir') ?? 'ltr', 'ltr');
  assert.equal(await p.locator('select[name=power]').inputValue(), '2');
  await p.goto(app + '#autoentrepreneur');
  await p.waitForSelector('#tool:not([hidden])');
  await p.fill('input[name=cashed]', '220000');
  assert.match(await p.textContent('#sum'), /السقف|dépassé/i);
});

test('a date is remembered, counted down, listed and exported', async t => {
  const p = await open(t);
  await p.goto(app + '#vignette');
  assert.ok(await p.isVisible('#suggest'));
  await p.click('#suggest');
  assert.match(await p.textContent('#countdown'), /janvier/);
  assert.ok(await p.isEnabled('#calendar'));
  const down = p.waitForEvent('download');
  await p.click('#calendar');
  const file = await down;
  assert.equal(file.suggestedFilename(), 'daleel-vignette.ics');
  const ics = fs.readFileSync(await file.path(), 'utf8');
  assert.match(ics, /BEGIN:VEVENT/);
  assert.match(ics, /RRULE:FREQ=YEARLY/);
  assert.match(ics, /BEGIN:VALARM/);
  await home(p);
  await p.waitForFunction(() => !document.body.dataset.guide);
  assert.ok(await p.isVisible('#dates'));
  assert.equal(await p.locator('#dates a').getAttribute('href'), '#vignette');
  await p.goto(app + '#vignette');
  await p.click('#forget');
  assert.equal(await p.textContent('#countdown'), '');
  assert.ok(!await p.isEnabled('#calendar'));
});

test('the emergency numbers dial out in both languages', async t => {
  const p = await open(t);
  await home(p);
  const dials = await p.locator('#numbers a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
  assert.deepEqual(dials, ['tel:19', 'tel:177', 'tel:15', 'tel:141']);
  await p.click('#language');
  assert.match(await p.textContent('#numbers'), /الشرطة/);
  assert.equal(await p.locator('#numbers a').count(), 4);
});

test('day and night are remembered and leave no sideways scroll', async t => {
  const p = await open(t);
  await p.click('#light');
  await p.reload();
  assert.equal(await p.getAttribute('html','data-light'),'night');
  assert.equal(await p.getAttribute('#light','aria-label'),'Mode jour');
  assert.equal(await p.getAttribute('meta[name=theme-color]','content'),'#0d162c');
  for (const hash of ['#passport','#']) for (const width of [320,390,700,820,1024,1440]) {
    await p.goto(app+hash);
    await p.setViewportSize({width,height:800});
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth),width,hash+' '+width);
  }
});

test('an unknown address shows a closed door and the way back', async t => {
  const p = await open(t);
  const answer = await p.goto(app+'guides/passport');
  assert.equal(answer.status(),404);
  assert.match(await p.textContent('h1'),/reste fermée/);
  assert.ok(await p.isVisible('#doorway [data-door=casier]'));
  await p.click('main a');
  await p.waitForSelector('.tile');
  assert.equal(p.url(),app);
});

test('index.html opens from its folder without a server', async t => {
  const p = await open(t);
  await p.goto(pathToFileURL(path.join(root,'index.html')).href+'#train');
  await p.check('input[value=route]');
  assert.equal(await p.textContent('#count'),'1 / 3');
  assert.ok(await p.isVisible('#doorway [data-door=train]'));
  await p.evaluate(() => document.fonts.ready);
  assert.ok(await p.evaluate(() => document.fonts.check('700 20px Alexandria') && [...document.fonts].some(font => font.status === 'loaded')));
});

async function exportText(page, selector, name) {
  const ready = page.waitForEvent('download');
  await page.click(selector);
  const file = await ready;
  assert.equal(file.suggestedFilename(), name);
  return fs.readFileSync(await file.path(), 'utf8');
}

test('all fifty guides, paths and online destinations are internally consistent', async t => {
  const p = await open(t);
  const data = await p.evaluate(() => {
    const names = Object.keys(guides);
    const errors = [];
    const pair = value => Array.isArray(value) && value.length === 2 && value.every(s => typeof s === 'string' && s.trim());
    for (const [id, g] of Object.entries(guides)) {
      if (![g.title, g.scope, g.subtitle, themes[g.theme]].every(pair)) errors.push(id);
      if (g.tool && !tools[g.tool]) errors.push('tool ' + id);
      if (![g.url, g.service || g.url].every(url => new URL(url).protocol === 'https:')) errors.push('url ' + id);
      if (id !== 'passport' && (g.steps.length < 3 || new Set(g.steps.map(row => row[0])).size !== g.steps.length ||
          g.steps.some(row => row.length !== 5 || !row.every(s => s.trim()) || !icons[row[0]]))) errors.push('steps ' + id);
      if (Doors.door(id).includes('undefined')) errors.push('art ' + id);
    }
    for (const id of [...journeys.flatMap(j => j.guides), ...Object.values(alsoUseful).flat(), ...Object.keys(letters)]) {
      if (!names.includes(id)) errors.push('missing ' + id);
    }
    return [names.length, Object.keys(themes).length, journeys.length, Object.keys(tools).length, Object.keys(letters).length, errors];
  });
  assert.deepEqual(data, [50, 7, 8, 5, 6, []]);
});

test('French, Arabic and Latin Darija, minor typos and compact layout at 320px', async t => {
  const p = await open(t);
  await p.setViewportSize({width:320, height:730});
  await home(p);
  await p.click('#layout');
  await p.reload();
  await p.waitForSelector('#cards.compact');
  for (const [term, slug] of [['bghit lmin7a','bourse'], ['bghit mo3id f sbitar','mawiidi'], ['بغيت ناخد موعد فالسبيطار','mawiidi'],
    ['البــطاقة الوَطنية','cnie'], ['mawiidii','mawiidi'], ['certificat négatfi', 'nom'], ['bztam','opposition']]) {
    await p.fill('#query',term);
    assert.ok(await p.isVisible('.tile[href="#'+slug+'"]'), term);
  }
  await p.fill('#query','no-match-8495391');
  await p.click('#restore');
  assert.equal(await p.locator('.tile:visible').count(),50);
  await p.click('#language');
  await p.click('#expand');
  await p.click('[data-path=lost]');
  assert.equal(await p.locator('#plan-items label').count(),4);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth),320);
  assert.ok(await p.locator('#planner').evaluate(el => el.scrollWidth <= el.clientWidth));
  await p.keyboard.press('Escape');
  await p.click('#emergency');
  assert.ok(await p.isVisible('#numbers-title:focus'));
});

test('a selective journey keeps progress, avoids duplicates and exports both deadline types', async t => {
  const p = await open(t);
  await home(p);
  await p.click('[data-path=jobs]');
  await p.uncheck('#plan-items input[value=naissance]');
  await p.uncheck('#plan-items input[value=casier]');
  await p.click('#add-plan');
  assert.equal(await p.locator('#plan-items a').count(),2);
  await p.click('#plan-items a[href="#concours"]');
  await p.check('#items input[value=posting]');
  await p.fill('#day','2030-04-02');
  await p.fill('#second-day','2030-04-19');
  await p.reload();
  assert.equal(await p.inputValue('#second-day'),'2030-04-19');
  const single = await exportText(p,'#calendar','daleel-concours.ics');
  assert.match(single,/UID:concours-next-20300419@daleel/);
  await home(p);
  assert.equal(await p.locator('#dates li').count(),2);
  await p.click('[data-path=jobs]');
  assert.ok(await p.isDisabled('#plan-items input[value=concours]'));
  await p.click('#add-plan');
  assert.equal(await p.locator('#plan-items a').count(),4);
  assert.match(await p.innerText('#plan-items a[href="#concours"]'), /Noter les deux dates/);
  const list = await exportText(p,'#export-plan','daleel-dossier-fr.txt');
  assert.match(list,/\[x\] Lire l’avis complet/);
  assert.match(list,/www.cnie.ma/);
  assert.equal(list.match(/Daleel · Concours publics/g).length,1);
  const dates = await exportText(p,'#export-dates','daleel-dossier.ics');
  assert.equal(dates.match(/BEGIN:VCALENDAR/g).length,1);
  assert.equal(dates.match(/BEGIN:VEVENT/g).length,2);
  assert.equal(dates.match(/BEGIN:VALARM/g).length,4);
  assert.match(dates,/DTSTART;VALUE=DATE:20300402/);
  assert.match(dates,/DTSTART;VALUE=DATE:20300419/);
  assert.ok(dates.split('\r\n').every(line => Buffer.byteLength(line) <= 75));
  await p.locator('#plan-items button').first().click();
  await p.click('#close');
  await p.click('.tile[href="#concours"]');
  await p.waitForSelector('#items input[value=posting]:checked');
  await p.click('#forget-second');
  assert.equal(await p.inputValue('#day'),'2030-04-02');
  await p.reload();
  assert.equal(await p.inputValue('#second-day'),'');
});

test('new calculators handle decimals, shared costs, empty amounts and invalid rider counts', async t => {
  const p = await open(t);
  await p.goto(app+'#autoroute');
  await p.fill('[name=km]', '200');
  await p.fill('[name=consumption]', '6.5');
  await p.fill('[name=litre]', '12');
  await p.fill('[name=toll]', '44');
  await p.fill('[name=riders]', '4');
  assert.match(await p.textContent('#sum'),/200,00/);
  assert.match(await p.textContent('#sum-text'),/50,00 DH par personne/);
  for (const bad of ['0', '-1', '1.5', '']) {
    await p.fill('[name=riders]',bad);
    assert.equal(await p.textContent('#sum'),'—');
  }
  await p.goto(app+'#restaurant');
  await p.selectOption('[name=meals]','2');
  assert.match(await p.textContent('#sum'),/56,00/);
  await p.fill('[name=days]', '11');
  await p.click('#language');
  assert.match(await p.textContent('#sum'),/30,80 درهم/);
  await p.goto(app+'#logement');
  await p.waitForFunction(() => document.body.dataset.guide === 'logement');
  await p.fill('[name=price]','');
  assert.equal(await p.textContent('#sum'),'—');
});

test('a private letter works offline, is literal text, and never enters saved progress or checklists', async t => {
  const p = await open(t, () => Object.defineProperty(navigator,'clipboard',{value:{writeText:s => { window.copied=s; }}}));
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.goto(app+'#telecom');
  await p.reload();
  await p.click('#writer summary');
  const secret = '<img src=x> private-marker';
  await p.fill('#draft-date','2026-10-21');
  await p.fill('#draft-facts',secret);
  await p.fill('#draft-goal','Merci de rectifier la facture.');
  await p.click('#draft-copy');
  assert.match(await p.evaluate(() => window.copied), /21\/10\/2026, <img src=x> private-marker/);
  assert.equal(await p.locator('#draft-output img').count(),0);
  await p.selectOption('#draft-lang','ar');
  assert.equal(await p.getAttribute('#draft-output','dir'),'rtl');
  assert.match(await exportText(p,'#draft-file','daleel-telecom-ar.txt'), /شكاية بخصوص/);
  await p.click('#pin');
  assert.doesNotMatch(await p.evaluate(() => JSON.stringify(localStorage)), /private-marker/);
  assert.doesNotMatch(await exportText(p,'#download','daleel-fr.txt'),/private-marker/);
  await home(p);
  assert.equal(await p.inputValue('#draft-facts'),'');
  assert.equal(await p.innerText('#draft-output'),'');
  await p.click('.tile[href="#telecom"]');
  await p.click('#writer summary');
  assert.equal(await p.inputValue('#draft-goal'),'');
});

test('folder changes and confirmed clearing are reflected across tabs, other site data is preserved', async t => {
  const p = await open(t);
  await p.evaluate(()=>localStorage.setItem('other-app','keep'));
  const q = await p.context().newPage();
  q.setDefaultTimeout(4000);
  await q.goto(app+'#passport');
  await p.click('#pin');
  await q.waitForSelector('#pin[aria-pressed=true]');
  await q.check('#items input[value=form]');
  await q.fill('#second-day','2031-08-02');
  await p.waitForFunction(()=>document.getElementById('second-day').value==='2031-08-02');
  await p.click('#folder');
  p.once('dialog', dialog=>dialog.dismiss());
  await p.click('#clear-device');
  assert.equal(await p.locator('#plan-items a').count(),1);
  p.once('dialog', dialog=>dialog.accept());
  await p.click('#clear-device');
  await q.waitForSelector('#pin[aria-pressed=false]');
  assert.equal(await q.inputValue('#second-day'),'');
  assert.equal(await q.textContent('#count'),'0 / 3');
  assert.equal(await q.evaluate(()=>localStorage.getItem('other-app')),'keep');
});

test('bad local data cannot break the folder or insert an invalid date', async t => {
  const p = await open(t, () => {
    localStorage.setItem('daleel.passport.v1', JSON.stringify({
      kind:'first', guardian:'adult', checked:[], lang:'fr', lists:{}, plan:['constructor','passport','passport',null,'missing'],
      dates:{passport:'2028-02-31', 'passport-next':['2029-01-01'], cnie:'2032-02-29'}
    }));
  });
  assert.equal(await p.inputValue('#day'),'');
  await p.click('#folder');
  assert.equal(await p.locator('#plan-items a').count(),1);
  await p.click('#close');
  await home(p);
  assert.equal(await p.locator('#dates li').count(),1);
  assert.equal(await p.getAttribute('#dates a','href'),'#cnie');
});

test('the key reaches every guide, preserves the choice on back and clears it on close', async t => {
  const p = await open(t);
  await home(p);
  const coverage = await p.evaluate(() => {
    const seen = new Set();
    function visit(id, trail = []) {
      if (trail.includes(id)) throw Error('cycle: ' + id);
      for (const [fr, ary, target] of questions[id].choices) {
        if (!fr || !ary) throw Error('missing translation ' + id);
        if (Array.isArray(target)) target.forEach(key => seen.add(key));
        else visit(target, [...trail, id]);
      }
    }
    situations.forEach(([id]) => visit(id));
    return [[...seen].sort(), Object.keys(guides).sort()];
  });
  assert.deepEqual(coverage[0], coverage[1]);
  await p.fill('#query', 'da3 liya bztam');
  await p.click('#unlock');
  assert.ok(await p.isDisabled('#key-next'));
  await p.check('#key-list [value=perte]');
  await p.check('#key-list [value=opposition]');
  await p.click('#key-next');
  assert.deepEqual(await p.locator('#key-list a').evaluateAll(nodes => nodes.map(a => a.hash)), ['#opposition','#perte']);
  await p.click('#key-back');
  assert.equal(await p.locator('#key-list :checked').count(), 2);
  await p.keyboard.press('Escape');
  await p.click('#unlock');
  assert.equal(await p.locator('#key-list :checked').count(), 0);
  assert.deepEqual(await p.evaluate(() => state.plan), []);
});

test('offline Darija answers skip completed registrations and the chosen guide opens on a narrow screen', async t => {
  const p = await open(t);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.reload();
  await home(p);
  await p.setViewportSize({width:320,height:640});
  await p.click('#language');
  await p.click('#unlock');
  for (const name of ['family','aid','household','aides']) {
    assert.ok(await p.locator('#key').evaluate(d => d.scrollWidth <= d.clientWidth));
    await p.click('#key-list [value="'+name+'"]');
  }
  assert.equal(await p.locator('#key-list a').count(),1);
  assert.equal(await p.getAttribute('#key-list a','href'),'#aides');
  await p.click('#key-next');
  assert.deepEqual(await p.evaluate(() => state.plan), ['aides']);
  await p.click('#plan-items a');
  await p.waitForSelector('body[data-guide=aides]');
  assert.equal(await p.locator('dialog[open]').count(),0);
});

test('a selective QR link transfers only guide IDs and requires confirmation on a fresh device', async t => {
  const p = await open(t);
  await p.goto(app+'?private=tracking#passport');
  await p.selectOption('#kind','renew');
  await p.check('#items input[value=identity]');
  await p.fill('#day','2030-05-09');
  await p.click('#pin');
  await home(p);
  await p.click('[data-path=social]');
  await p.click('#add-plan');
  await p.click('#send-plan');
  await p.click('#transfer-selection summary');
  await p.uncheck('#transfer-list input[value=rsu]');
  const href = await p.inputValue('#transfer-link');
  assert.equal(href,app+'#liste1=AQN');
  const [file] = await Promise.all([p.waitForEvent('download'), p.click('#transfer-save')]);
  assert.equal(file.suggestedFilename(),'daleel-qr.png');
  const data = fs.readFileSync(await file.path());
  assert.equal(data.toString('hex',0,8),'89504e470d0a1a0a');
  for (const id of ['passport','rnp','aides']) await p.uncheck('#transfer-list input[value='+id+']');
  assert.ok(await p.isHidden('#transfer-output'));
  assert.equal(await p.inputValue('#transfer-link'),'');
  await p.keyboard.press('Escape');
  assert.ok(await p.isVisible('#planner'));
  assert.equal(await p.locator('#plan-items a').count(),4);

  const recipient = await open(t);
  await recipient.click('#pin');
  await recipient.goto(href);
  await recipient.waitForSelector('#plan-items input[value=rnp]');
  assert.deepEqual(await recipient.evaluate(() => state.plan), ['passport']);
  assert.equal(await recipient.locator('#plan-items input').count(),3);
  assert.ok(await recipient.isDisabled('#plan-items input[value=passport]'));
  await recipient.uncheck('#plan-items input[value=rnp]');
  await recipient.click('#add-plan');
  assert.deepEqual(await recipient.evaluate(() => state.plan), ['passport','aides']);
  await recipient.click('#plan-items a[href="#passport"]');
  await recipient.waitForSelector('body[data-guide=passport]');
  assert.equal(await recipient.inputValue('#day'),'');
  assert.equal(await recipient.inputValue('#kind'),'first');
  assert.equal(await recipient.locator('#items input:checked').count(),0);
});

test('share codes stay stable for all guides and reject unknown, repeated and oversized payloads', async t => {
  const p = await open(t);
  const [expected,received] = await p.evaluate(() => {
    const all = Object.keys(guides).reverse();
    return [all, readLink(folderLink(all).split('#')[1]).guides];
  });
  assert.deepEqual(received, expected);
  assert.equal(await p.evaluate(() => folderLink(['rnp','rsu','aides'])),app+'#liste1=QRN');
  for (const value of ['', 'aA!', 'AA', '-', 'A'.repeat(200)]) {
    await p.goto(app+'#liste1='+value);
    await p.waitForSelector('#lost:visible');
    assert.equal(await p.locator('dialog[open]').count(),0);
    assert.deepEqual(await p.evaluate(() => state.plan),[]);
  }
});

test('every counter question has two scripts, stays usable offline and exports the selected phrase as PNG', async t => {
  const p = await open(t);
  const [expected,translated] = await p.evaluate(() => [
    Object.keys(guides).sort(),
    Object.keys(requests).filter(key => /[a-z]/i.test(requests[key][0]) && /[\u0600-\u06ff]/.test(requests[key][1])).sort()
  ]);
  assert.deepEqual(expected, translated);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.reload();
  await p.setViewportSize({width:320,height:600});
  await p.click('#language');
  await p.click('#show-counter');
  assert.match(await p.innerText('#phrase-fr'),/passeport/);
  assert.equal(await p.locator('#phrases button').count(),7);
  assert.ok(await p.locator('#counter').evaluate(el => el.scrollWidth <= el.clientWidth));
  await p.locator('#phrases button').last().click();
  assert.match(await p.innerText('#phrase-ary'),/الكتابة/);
  assert.match(await p.innerText('#phrase-fr'),/écrit/);
  const [file] = await Promise.all([p.waitForEvent('download'),p.click('#counter-image')]);
  assert.equal(file.suggestedFilename(),'daleel-passport-guichet.png');
  const data = fs.readFileSync(await file.path());
  assert.equal(data.toString('hex',0,8),'89504e470d0a1a0a');
  assert.equal(data.readUInt32BE(16),1080);
  await p.click('#counter-close');
  await home(p);
  await p.click('.tile[href="#train"]');
  await p.click('#show-counter');
  assert.match(await p.innerText('#phrase-fr'),/quai/);
  await p.keyboard.press('Escape');
  assert.ok(await p.isVisible('#show-counter:focus'));
});
