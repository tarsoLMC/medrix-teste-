const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

(async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'medrix-pages-'));
  fs.symlinkSync(path.resolve('out'), path.join(root, 'medrix-teste-'), 'dir');
  const server = spawn('python3', ['-m', 'http.server', '4173', '--bind', '127.0.0.1', '--directory', root], { stdio: 'ignore' });
  try {
    const url = 'http://127.0.0.1:4173/medrix-teste-/';
    for (let i = 0; i < 60; i++) {
      try { if ((await fetch(url)).ok) break; } catch {}
      await new Promise(r => setTimeout(r, 250));
    }
    for (const [name, args] of [
      ['software WebGL', ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']],
      ['no WebGL', ['--disable-webgl']]
    ]) {
      const browser = await chromium.launch({args});
      try {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => { errors.push(String(error)); console.log('PAGE ERROR:', error.stack || error.message); });
        page.on('response', response => {
          if (response.status() >= 400 && response.url().startsWith(url)) {
            errors.push('HTTP ' + response.status() + ' ' + response.url());
          }
        });
        const res = await page.goto(url, {waitUntil:'load'});
        if (!res || !res.ok()) throw new Error('Failed to load exported HTML');
        await page.waitForTimeout(1800);
        await page.locator('h1').filter({hasText:'Conteúdo que posiciona.'}).waitFor({state:'visible', timeout:10000});
        for (let i = 0; i < 5; i++) {
          await page.evaluate(() => window.scrollBy(0, window.innerHeight));
          await page.waitForTimeout(350);
        }
        if (errors.length) throw new Error(name + ': ' + errors.join('\n'));
        console.log('PASS:', name);
      } finally { await browser.close(); }
    }
  } finally { server.kill(); fs.rmSync(root, {recursive:true, force:true}); }
})().catch(e => { console.error(e); process.exitCode = 1; });
