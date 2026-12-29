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
  const name = req.url === '/' ? 'index.html' : req.url.split('?')[0].slice(1);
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
  assert.equal(await page.locator('textarea').count(), 0);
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
