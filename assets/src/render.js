// Render assets/*.png from cards.html. Needs Node + Playwright. Run from the repo root:
//   node assets/src/render.js
// Card thumbnails are read from assets/src/thumbs/ (copies of screenshots from each project's repo,
// not committed): invoice.png, remotectrl.png, khkt.jpg, board-light.png, board-dark.png.
const path = require('path');
const { chromium } = require('playwright');
const src = 'file://' + path.join(__dirname, 'cards.html');
const out = path.join(__dirname, '..');
const OUT = process.env.OUT || out;
const IDS = ['trajlint', 'ai-invoice-extractor', 'remotectrl-public', 'waste-sorter', 'drowsiness-detection', 'student-matching'];
const SIZE = { banner: [1280, 360], stats: [1280, 190], card: [640, 360], repo: [1280, 360] };

(async () => {
  const browser = await chromium.launch();
  const shot = async (kind, theme, file, id = '') => {
    const [w, h] = SIZE[kind];
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await page.goto(`${src}?kind=${kind}&theme=${theme}&id=${id}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, file) });
    await page.close();
    console.log('wrote', file);
  };
  for (const theme of ['light', 'dark']) {
    await shot('banner', theme, `banner-${theme}.png`);
    await shot('stats', theme, `stats-${theme}.png`);
    for (const id of IDS) await shot('card', theme, `card-${id}-${theme}.png`, id);
    if (process.env.REPO_BANNERS) for (const id of IDS.slice(1)) await shot('repo', theme, `repo-${id}-${theme}.png`, id);
  }
  await browser.close();
})();
