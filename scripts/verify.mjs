import puppeteer from 'puppeteer-core';
import fs from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const chromeCache = path.join(homedir(), '.cache/puppeteer/chrome');
const cachedChrome = existsSync(chromeCache)
  ? readdirSync(chromeCache)
      .reverse()
      .map((version) =>
        path.join(
          chromeCache,
          version,
          'chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
        ),
      )
  : [];
const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  ...cachedChrome,
];
const executablePath = candidates.find((p) => p && existsSync(p));
if (!executablePath) throw new Error('Set CHROME_PATH to your Chrome/Chromium executable.');
const base = process.env.TEST_URL || 'http://127.0.0.1:5173';
await fs.mkdir('verification', { recursive: true });
const b = await puppeteer.launch({ headless: true, executablePath });
const p = await b.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
const results = [];
try {
  for (const width of [360, 390, 768, 1440, 1920]) {
    await p.setViewport({ width, height: 1000 });
    await p.goto(base, { waitUntil: 'networkidle0' });
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const layout = await p.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      broken: [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src),
      h1: document.querySelectorAll('h1').length,
      missingAnchors: [...document.querySelectorAll('a[href^="#"]')]
        .filter((a) => !document.getElementById(a.hash.slice(1)))
        .map((a) => a.hash),
    }));
    assert(layout.scrollWidth <= width, `Overflow at ${width}: ${layout.scrollWidth}`);
    assert.equal(layout.broken.length, 0);
    assert.equal(layout.h1, 1);
    assert.equal(layout.missingAnchors.length, 0);
    results.push({ width, ...layout });
    if ([390, 1440].includes(width)) {
      await p.screenshot({ path: `verification/final-${width}.png` });
      await p.screenshot({ path: `verification/final-full-${width}.png`, fullPage: true });
    }
  }
  await p.setViewport({ width: 1440, height: 1000 });
  await p.goto(base, { waitUntil: 'networkidle0' });
  await p.click('.billing-switch button:nth-child(2)');
  assert.equal(await p.$eval('.price-card:last-child .price strong', (e) => e.textContent), '$99');
  assert.match(await p.$eval('.price-card:last-child .price', (e) => e.textContent), /per year/);
  assert.match(await p.$eval('.saving', (e) => e.textContent), /17.5%/);
  await p.click('.billing-switch button:first-child');
  assert.equal(await p.$eval('.price-card:last-child .price strong', (e) => e.textContent), '$10');
  for (let i = 0; i < 7; i++) {
    await p.click(`#question-${i}`);
    assert.equal(await p.$eval(`#question-${i}`, (e) => e.getAttribute('aria-expanded')), 'true');
    const text = await p.$eval(`#answer-${i}`, (e) => e.innerText);
    assert(text.length > 60);
    assert(!text.includes('Frequently Asked'));
  }
  await p.focus('#question-0');
  await p.keyboard.press('Enter');
  assert.equal(await p.$eval('#question-0', (e) => e.getAttribute('aria-expanded')), 'false');
  await p.setViewport({ width: 390, height: 844 });
  await p.goto(base, { waitUntil: 'networkidle0' });
  await p.click('.menu-button');
  assert.equal(await p.$eval('.menu-button', (e) => e.getAttribute('aria-expanded')), 'true');
  await p.click('.navigation a[href="#pricing"]');
  assert.equal(await p.$eval('.menu-button', (e) => e.getAttribute('aria-expanded')), 'false');
  await p.click('.menu-button');
  await p.keyboard.press('Escape');
  assert.equal(await p.$eval('.menu-button', (e) => e.getAttribute('aria-expanded')), 'false');
  for (const path of ['/waitlist', '/privacy-policy']) {
    for (const width of [390, 1440]) {
      await p.setViewport({ width, height: 1000 });
      await p.goto(base + path, { waitUntil: 'networkidle0' });
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.screenshot({
        path: `verification/final${path.replace('/', '-')}-${width}.png`,
        fullPage: true,
      });
      await fs.writeFile(
        `verification/${path.slice(1)}-rendered.txt`,
        await p.evaluate(() => document.body.innerText),
      );
    }
  }
  await p.goto(base + '/waitlist', { waitUntil: 'networkidle0' });
  await p.type('#email', 'template-test@example.com');
  await p.click('form button');
  assert.match(await p.$eval('[role="status"]', (e) => e.textContent), /not accepting sign-ups/);
  await p.click('.play-video');
  await p.waitForFunction(
    () => {
      const v = document.querySelector('video');
      return !v.paused && v.currentTime > 0;
    },
    { timeout: 20000 },
  );
  await p.$eval('video', (v) => v.pause());
  assert.equal(errors.length, 0, errors.join('\n'));
  await fs.writeFile(
    'verification/results.json',
    JSON.stringify(
      {
        passed: true,
        layouts: results,
        checks: [
          'Monthly/yearly pricing and computed saving',
          'Seven FAQ answers, multiple expanded, keyboard collapse',
          'Mobile navigation, anchor selection, Escape close',
          'Waitlist and privacy routes at mobile and desktop widths',
          'Waitlist preview reports no data saved',
          'Local video playback',
          'No browser runtime errors',
        ],
      },
      null,
      2,
    ),
  );
  console.log(
    'PASS: layouts, assets, pricing, FAQ, keyboard, navigation, pages, form preview, video, runtime errors',
  );
} finally {
  await b.close();
}
