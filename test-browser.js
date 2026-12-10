/* USSD Naija — headless browser checks: page health, search filtering,
   category chips, copy/dial buttons, placeholder rules, favourites
   persistence across reload, disclaimer visibility, Mini App layer.
   Serve first:  python3 -m http.server 8911 --directory .   (project root)
   Then:         node test-browser.js */
const puppeteer = require('/home/hatch/workspace/demo-video/node_modules/puppeteer');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
function log(name, ok, extra) { results.push([name, ok]); console.log((ok ? 'PASS' : 'FAIL') + ' — ' + name + (extra ? ' :: ' + extra : '')); }

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new', protocolTimeout: 120000,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--ignore-certificate-errors',
      '--proxy-server=http://127.0.0.1:18080'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + String(e).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 200)); });

  await page.goto('http://127.0.0.1:8911/site/', { waitUntil: 'networkidle2', timeout: 90000 });
  await sleep(800);

  const total = await page.evaluate(() => window.__ussd.data.length);
  const cards = await page.evaluate(() => document.querySelectorAll('#results .inst').length);
  log('page loads, all institutions render', cards === total && total >= 25, cards + '/' + total + ' cards');
  log('no page errors on load', errors.length === 0, errors.join(' | '));
  log('not in Telegram mode in plain browser', await page.evaluate(() => window.__ussd.tgActive === false));
  log('footer visible in plain browser', await page.evaluate(() => getComputedStyle(document.querySelector('footer')).display !== 'none'));
  log('footer links TONScope + Discaro, not itself', await page.evaluate(() => {
    const hrefs = [...document.querySelectorAll('footer a')].map(a => a.href);
    return hrefs.some(h => h.includes('/tonscope/')) && hrefs.some(h => h.includes('discaro.vercel.app')) &&
      !hrefs.some(h => h.includes('ussd-naija'));
  }));

  /* copy + dial buttons */
  const btns = await page.evaluate(() => ({
    copy: document.querySelectorAll('.copy-btn').length,
    dial: document.querySelectorAll('.dial-btn').length,
    dialHrefsOk: [...document.querySelectorAll('.dial-btn')].every(a => /^tel:\*?[\d*]+%23$|^tel:\d+$/.test(a.getAttribute('href'))),
    placeholderDial: [...document.querySelectorAll('.action')].filter(r =>
      r.querySelector('.code') && r.querySelector('.code').textContent.includes('[') && r.querySelector('.dial-btn')).length,
    placeholderNotes: [...document.querySelectorAll('.ph-note')].length,
  }));
  log('copy buttons present on codes', btns.copy >= 100, btns.copy + ' copy buttons');
  log('dial buttons present with tel: %23 links', btns.dial >= 25 && btns.dialHrefsOk, btns.dial + ' dial buttons');
  log('placeholder codes have NO dial button', btns.placeholderDial === 0);
  log('placeholder codes carry replace-the-bracket note', btns.placeholderNotes >= 10, btns.placeholderNotes + ' notes');

  /* disclaimer */
  const bodyText = await page.evaluate(() => document.body.innerText);
  log('disclaimer visible (PIN warning)', /never asks for your PIN/i.test(bodyText));
  log('last-verified date visible', /Last verified: 10 December 2026/.test(bodyText));

  /* search by alias */
  await page.type('#search', 'gtb');
  await sleep(300);
  let names = await page.evaluate(() => [...document.querySelectorAll('#results .inst-name')].map(e => e.textContent));
  log("search 'gtb' finds GTBank", names.some(n => /GTBank/.test(n)), names.join(', '));
  log("search 'gtb' narrows the list", names.length < total, names.length + ' results');

  /* search by action */
  await page.evaluate(() => { const s = document.getElementById('search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.type('#search', 'balance');
  await sleep(300);
  const bal = await page.evaluate(() => ({
    cards: document.querySelectorAll('#results .inst').length,
    hits: document.querySelectorAll('#results .action.hit').length,
  }));
  log("search 'balance' shows many institutions", bal.cards >= 10, bal.cards + ' cards');
  log("search 'balance' highlights matching actions", bal.hits >= 10, bal.hits + ' highlighted');

  /* no-results state */
  await page.evaluate(() => { const s = document.getElementById('search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.type('#search', 'zzzznothing');
  await sleep(300);
  log('nonsense search shows empty state', await page.evaluate(() => !!document.querySelector('#results .empty')));
  await page.evaluate(() => { const s = document.getElementById('search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });
  await sleep(200);

  /* category chips */
  await page.click('#chips button[data-cat="networks"]');
  await sleep(300);
  const netCats = await page.evaluate(() => [...document.querySelectorAll('#results .inst-cat')].map(e => e.textContent));
  log('Networks chip shows only networks', netCats.length >= 4 && netCats.every(c => c === 'Network'), netCats.join(', '));
  await page.click('#chips button[data-cat="government"]');
  await sleep(300);
  const govText = await page.evaluate(() => document.getElementById('results').innerText);
  log('Government chip shows NIN/BVN codes', /\*346#/.test(govText) && /\*565/.test(govText));
  await page.click('#chips button[data-cat="all"]');
  await sleep(300);

  /* favourites: star GTBank, check chip, reload, persistence */
  await page.evaluate(() => {
    const card = document.querySelector('#results .inst[data-id="gtbank"]');
    card.scrollIntoView();
    card.querySelector('.star').click();
  });
  await sleep(300);
  await page.click('#chips button[data-cat="favourites"]');
  await sleep(300);
  names = await page.evaluate(() => [...document.querySelectorAll('#results .inst-name')].map(e => e.textContent));
  log('Favourites chip shows starred GTBank only', names.length === 1 && /GTBank/.test(names[0]), names.join(', '));
  await page.reload({ waitUntil: 'networkidle2' });
  await sleep(600);
  await page.click('#chips button[data-cat="favourites"]');
  await sleep(300);
  names = await page.evaluate(() => [...document.querySelectorAll('#results .inst-name')].map(e => e.textContent));
  log('favourite persists across reload', names.length === 1 && /GTBank/.test(names[0]), names.join(', '));
  /* unstar to leave a clean state */
  await page.evaluate(() => document.querySelector('#results .inst .star').click());
  await sleep(200);
  log('un-starring empties favourites', await page.evaluate(() =>
    JSON.parse(localStorage.getItem('ussd-naija-favourites') || '[]').length === 0));

  /* screenshot for visual QA */
  await page.click('#chips button[data-cat="all"]');
  await sleep(300);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(200);
  await page.screenshot({ path: __dirname + '/test-screenshot.png' });
  log('screenshot saved', true);
  log('no page errors through whole run', errors.length === 0, errors.join(' | '));

  await browser.close();
  const passed = results.filter(r => r[1]).length;
  console.log('\n' + passed + '/' + results.length + ' browser tests passed');
  process.exit(passed === results.length ? 0 : 1);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
