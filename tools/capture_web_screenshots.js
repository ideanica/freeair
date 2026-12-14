/**
 * Capture real FreeAir screenshots from the web build.
 *
 * Prerequisites
 * -------------
 *   1. Flutter web build is available:
 *        flutter build web --release
 *   2. Dependencies installed in this folder:
 *        cd tools && npm init -y && npm install puppeteer-core
 *   3. A static server is serving build/web, e.g.:
 *        (cd build/web && python3 -m http.server 8099 --bind 127.0.0.1)
 *
 * Run
 * ---
 *   CDP_CHROME=/usr/bin/google-chrome node tools/capture_web_screenshots.js
 *
 * Environment variables:
 *   BASE_URL   default http://127.0.0.1:8099
 *   OUT_DIR    default ./screenshots
 *   CDP_CHROME default /usr/bin/google-chrome
 *   VW, VH     viewport logical size (default 390 x 844)
 *   DSF        device scale factor (default 3)
 */

const path = require('path');
const fs = require('fs');
const puppeteer = require('puppeteer-core');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8099';
const OUT = process.env.OUT_DIR || path.resolve(__dirname, '..', 'screenshots');
const CHROME = process.env.CDP_CHROME || '/usr/bin/google-chrome';
const VW = Number(process.env.VW || 390);
const VH = Number(process.env.VH || 844);
const DSF = Number(process.env.DSF || 3);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function newPage(browser) {
  const page = await browser.newPage();
  await page.setViewport({
    width: VW,
    height: VH,
    deviceScaleFactor: DSF,
    isMobile: true,
    hasTouch: true,
  });
  return page;
}

async function shot(page, name) {
  await sleep(1200);
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file });
  console.log('wrote', path.relative(process.cwd(), file));
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
    ],
  });

  // --- Main tab screens (home is the default route) ----------------------
  const tabPage = await newPage(browser);
  await tabPage.goto(`${BASE}/`, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(7000); // let Flutter attach and the first cycle settle

  await shot(tabPage, 'home');

  // Bottom navigation coordinates for a 390-wide phone layout.
  const cx = (i) => 20 + i * 70 + 35; // 5 equal slots inside padding
  const cy = VH - 43;                 // vertical center of the tab row
  const clickTab = async (i) => {
    const x = i === 2 ? VW / 2 : cx(i); // center orb for the Breathe tab
    const y = i === 2 ? cy - 18 : cy;
    await tabPage.mouse.click(x, y);
  };

  await clickTab(1);
  await shot(tabPage, 'history');

  await clickTab(2);
  await shot(tabPage, 'breathe');

  await clickTab(3);
  await shot(tabPage, 'stats');

  await clickTab(4);
  await shot(tabPage, 'profile');

  await tabPage.close();

  // --- Sub-screens via Flutter web hash routes --------------------------
  for (const [name, route] of [
    ['sources', '/#/sources'],
    ['notifications', '/#/notifications'],
  ]) {
    const page = await newPage(browser);
    await page.goto(`${BASE}${route}`, {
      waitUntil: 'networkidle2',
      timeout: 60000,
    });
    await sleep(7000);
    await shot(page, name);
    await page.close();
  }

  await browser.close();
  console.log('done.');
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
