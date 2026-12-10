const { chromium } = require('playwright');
const fs = require('fs');
exports.open = async (opts = {}) => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const ctx = await b.newContext(Object.assign({ viewport: { width: 1440, height: 900 }, acceptDownloads: true }, opts));
  const p = await ctx.newPage();
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  p.logs = [];
  p.on('console', m => { if (m.type() !== 'log' && m.type() !== 'debug') p.logs.push(m.type() + ': ' + m.text().slice(0, 400)); });
  p.on('pageerror', e => p.logs.push('PAGEERROR: ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' | ')));
  p.on('dialog', d => { p.logs.push('DIALOG: ' + d.message()); d.dismiss(); });
  await p.route(/^https?:/, r => { p.logs.push('NET: ' + r.request().url().slice(0, 120)); r.abort(); });
  await p.goto('file://' + (process.env.LIVE || require('path').resolve(__dirname, '../index.html')));
  await p.waitForTimeout(5000);
  return { b, ctx, p };
};
