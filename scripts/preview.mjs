import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { couple, dates } from '../src/lib/wedding.ts';

const file = (path) => pathToFileURL(resolve(path)).href;
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(file('src/app.html'));
  await page.setContent(`
    <style>
      @font-face{font-family:Cinzel;src:url('${file('node_modules/@fontsource/cinzel/files/cinzel-latin-400-normal.woff2')}')}
      @font-face{font-family:Script;src:url('${file('node_modules/@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2')}')}
      body{background:#37040a url('${file('static/art/surround.webp')}') center/cover;display:grid;place-content:center;height:630px;margin:0;text-align:center;color:#ffe7a8;font:25px Cinzel;letter-spacing:.22em}
      main{background:radial-gradient(#90152770,transparent 70%);padding:90px}
      h1{font:134px/1.1 Script;letter-spacing:0;margin:52px 0 26px;color:#ffedc9;text-shadow:1px 3px 14px #200}
      div{font-size:30px;letter-spacing:.08em}
      body:after{content:"";position:fixed;inset:18px;border:4px double #d4a653bd}
    </style>
    <main>A Wedding Invitation<h1></h1><div></div></main>`);
  await page.locator('h1').evaluate((el, text) => (el.textContent = text), couple);
  await page.locator('div').evaluate((el, text) => (el.textContent = text), dates);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'static/preview.jpg', quality: 91 });
} finally {
  await browser.close();
}
