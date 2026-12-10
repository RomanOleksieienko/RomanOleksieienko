// Renders the profile README images (light + dark) from HTML. GitHub strips CSS, so borders, radii and type live in PNGs.
import { chromium } from '/Users/roman/anya-22/node_modules/playwright/index.mjs';
import { readFileSync, mkdirSync } from 'node:fs';
const D = new URL('.', import.meta.url).pathname, A = D + '../assets/';
mkdirSync(A + 'ui', { recursive: true });
const img = (f) => 'data:image/jpeg;base64,' + readFileSync(A + f).toString('base64');
const T = {
  dark: { bg: 'transparent', card: '#161B26', line: '#2A3142', ink: '#F2F4F8', grey: '#8B93A6', chrome: '#1C2230', pill: '#151A24', bar: '#E9ECF2', barbg: '#2A3142', glow: 'rgba(0,0,0,.55)' },
  light: { bg: 'transparent', card: '#FFFFFF', line: '#D9DEE6', ink: '#12151C', grey: '#5E6675', chrome: '#F4F6F9', pill: '#FFFFFF', bar: '#12151C', barbg: '#E6E9EE', glow: 'rgba(20,30,50,.16)' },
};
const css = (t) => `@font-face{font-family:Inter;src:url(data:font/woff2;base64,${readFileSync(D + 'Inter-Variable.woff2').toString('base64')}) format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0}body{background:transparent;font-family:Inter,system-ui;color:${t.ink};-webkit-font-smoothing:antialiased;padding:24px}
.win{border-radius:16px;overflow:hidden;background:${t.card};box-shadow:0 0 0 1px ${t.line},0 22px 44px -18px ${t.glow}}
.bar{display:flex;align-items:center;gap:8px;height:34px;padding:0 14px;background:${t.chrome};border-bottom:1px solid ${t.line};font-size:12.5px;color:${t.grey};font-weight:600}
.bar i{width:11px;height:11px;border-radius:50%;background:#FF5F57}.bar i:nth-child(2){background:#FEBC2E}.bar i:nth-child(3){background:#28C840}
.bar .u{flex:1;text-align:center;margin-right:50px}.bar .y{margin-left:auto}
.shot{display:block;width:100%}
.cap{padding:14px 16px 16px}.cap b{display:block;font-size:17px;font-weight:700;letter-spacing:-.01em}.cap span{display:block;margin-top:3px;font-size:13.5px;color:${t.grey}}
.pill{display:inline-flex;align-items:center;gap:9px;height:44px;padding:0 18px;border-radius:999px;background:${t.pill};box-shadow:0 0 0 1px ${t.line};font-size:15px;font-weight:650;white-space:nowrap}
.pill.main{background:${t.ink};color:${t.card};box-shadow:none}
.pill svg{width:17px;height:17px}
.label{font-size:12px;font-weight:700;letter-spacing:.14em;color:${t.grey};text-transform:uppercase;display:flex;align-items:center;gap:12px;width:880px}
.label::after{content:"";flex:1;height:1px;background:${t.line}}
.tools{display:flex;flex-wrap:wrap;gap:10px;width:880px}.tools .pill{height:40px;font-size:14px;font-weight:600}
.lang{width:880px;padding:20px 22px;border-radius:16px;background:${t.card};box-shadow:0 0 0 1px ${t.line}}
.lr{display:grid;grid-template-columns:150px 1fr 90px;align-items:center;gap:18px;padding:9px 0}
.lr b{font-size:15px;font-weight:650}.lr em{font-style:normal;font-size:13px;color:${t.grey};text-align:right}
.lr i{height:6px;border-radius:3px;background:${t.barbg};position:relative;overflow:hidden}.lr i::after{content:"";position:absolute;inset:0;width:var(--w);background:${t.bar};border-radius:3px}`;
const ic = {
  globe: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2.2 2.3 3.2 4.8 3.2 7.5s-1 5.2-3.2 7.5c-2.2-2.3-3.2-4.8-3.2-7.5s1-5.2 3.2-7.5z"/></svg>',
  in: '<svg viewBox="0 0 20 20" fill="currentColor"><rect x="2.5" y="2.5" width="15" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="5.6" y="8.4" width="1.9" height="6" rx=".4"/><circle cx="6.55" cy="6.2" r="1.1"/><path d="M9.3 8.4h1.8v.9c.4-.6 1.1-1.1 2.2-1.1 1.6 0 2.3 1 2.3 2.7v3.5h-1.9v-3.2c0-.9-.3-1.4-1.1-1.4-.8 0-1.4.6-1.4 1.5v3.1H9.3z"/></svg>',
  tg: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M17.5 3.5 2.8 9.2l5 1.9 1.9 5.4 2.7-3.2 3.6 2.7z"/><path d="m7.8 11.1 6.2-4.4"/></svg>',
  mail: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="m3 5.5 7 5 7-5"/></svg>',
};
const parts = {
  hero: () => `<div class="win" style="width:1400px"><div class="bar"><i></i><i></i><i></i><span class="u">oleksieienko.com</span></div><img class="shot" src="${img('hero.jpg')}"></div>`,
  ...Object.fromEntries([['youhodler', 'YouHodler', 'Swiss Web3 fintech · website, growth & CRM', '2024'], ['maisonvael', 'Maison Vael', 'Luxury fashion e-commerce · Next.js', '2026'],
    ['arctrade', 'ARC.TRADE', 'Crypto trading platform · Next.js', '2026'], ['wagmio', 'Wagmio', 'Crypto education · web & app', '2024']].map(([k, n, s, y]) =>
    ['card-' + k, () => `<div class="win" style="width:520px"><div class="bar"><i></i><i></i><i></i><span class="y">${y}</span></div><img class="shot" src="${img(k + '.jpg')}"><div class="cap"><b>${n}</b><span>${s}</span></div></div>`])),
  'btn-portfolio': () => `<span class="pill main">${ic.globe}Portfolio</span>`,
  'btn-linkedin': () => `<span class="pill">${ic.in}LinkedIn</span>`,
  'btn-telegram': () => `<span class="pill">${ic.tg}Telegram</span>`,
  'btn-email': () => `<span class="pill">${ic.mail}contact@oleksieienko.com</span>`,
  'label-work': () => `<div class="label">Selected work</div>`,
  'label-tools': () => `<div class="label">Toolkit</div>`,
  'label-lang': () => `<div class="label">Languages</div>`,
  tools: () => `<div class="tools">${['Figma', 'Photoshop', 'Illustrator', 'Webflow', 'Framer', 'Codex', 'Cursor', 'Midjourney', 'Next.js'].map((x) => `<span class="pill">${x}</span>`).join('')}</div>`,
  langs: () => `<div class="lang">${[['Russian', 'native', 100], ['Ukrainian', 'native', 100], ['English', 'fluent', 90], ['Norwegian', 'B1', 55], ['Dutch', 'A1, learning', 22]].map(([l, v, w]) => `<div class="lr"><b>${l}</b><i style="--w:${w}%"></i><em>${v}</em></div>`).join('')}</div>`,
};
const b = await chromium.launch({ executablePath: '/Users/roman/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing' });
// Screenshots keep their own resolution (hero 1800 px, cards 800 px); type-only parts render at 2x.
const pages = {};
const pageFor = async (s) => (pages[s] ||= await b.newPage({ viewport: { width: 1500, height: 1200 }, deviceScaleFactor: s }));
for (const [theme, t] of Object.entries(T).filter(([k]) => k === 'light')) for (const [name, f] of Object.entries(parts)) {
  const p = await pageFor(name === 'hero' ? 1.25 : name.startsWith('card') ? 1.5 : 2);
  await p.setContent(`<style>${css(t)}</style><div id="x" style="display:inline-block;padding:${name.startsWith('btn') ? 2 : /^(hero|card)/.test(name) ? 24 : 4}px">${f()}</div>`);
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#x').screenshot({ path: `${A}ui/${name}-${theme}.png`, omitBackground: true });
}
await b.close(); console.log('ok');
