const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

const app = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
let browser;
before(async () => { browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH }); });
after(async () => browser?.close());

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
  const fs = require('node:fs');
  const server = require('node:http').createServer((req,res) => {
    const file = req.url === '/' ? 'index.html' : req.url.slice(1);
    const types = { html:'text/html', css:'text/css', js:'text/javascript', svg:'image/svg+xml' };
    if (!/^[a-z]+\.(html|css|js|svg)$/.test(file) || !fs.existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type':types[file.split('.')[1]]+'; charset=utf-8'});
    res.end(fs.readFileSync(file));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const p = await open(t);
  await p.goto('http://127.0.0.1:'+server.address().port+'/#passport');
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
  await p.click('#back');
  await p.click('[href="#concours"]');
  await p.reload();
  assert.ok(await p.isVisible('#offline'));
  assert.match(await p.textContent('h1'), /مباريات/);
  assert.match(await p.textContent('footer'), /مستقل/);
});

test('directory search in both languages and independent progress across all guides', async t => {
  const p = await open(t);
  await p.setViewportSize({width:320,height:780});
  await p.click('#back');
  const links = await p.locator('.tile').evaluateAll(nodes => nodes.map(n => n.hash));
  assert.equal(links.length,8);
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
    await p.click('#back');
    await p.waitForSelector('.tile[href="'+link+'"] b');
  }
  await p.click('[href="#train"]');
  await p.reload();
  assert.equal(await p.textContent('#count'),'1 / 3');
  assert.equal(await p.getAttribute('.primary','href'),'https://www.oncf-voyages.ma/');
});
