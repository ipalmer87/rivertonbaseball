// Pull each page's rendered content from the local WordPress build (localhost:8080)
// and turn it into a Beaver Builder layout plan: rows > columns > HTML modules.
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const pages = JSON.parse(fs.readFileSync(new URL('./pages.json', import.meta.url)));
fs.mkdirSync(new URL('./layouts/', import.meta.url), { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.addInitScript(() => localStorage.setItem('theme', 'light'));
const media = JSON.parse(fs.readFileSync(new URL('./media.json', import.meta.url)));
const all = {};
for (const pg of pages) {
  await p.goto('http://localhost:8080' + pg.path, { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => {
    const DROP = /^(is-layout|wp-block-group|wp-block-heading|wp-block-paragraph|wp-block-list|entry-content|wp-block-post-content|wp-container|rb-ready$)/;
    const clean = (el) => {
      const c = el.cloneNode(true);
      [c, ...c.querySelectorAll('*')].forEach((e) => {
        if (e.classList) { [...e.classList].filter((x) => DROP.test(x)).forEach((x) => e.classList.remove(x)); if (!e.classList.length) e.removeAttribute('class'); }
        for (const a of ['href', 'src']) { const v = e.getAttribute && e.getAttribute(a); if (v && v.startsWith('http://localhost:8080')) e.setAttribute(a, v.slice(21) || '/'); }
        if (e.removeAttribute) e.removeAttribute('srcset');
        if (e.tagName === 'DETAILS') e.removeAttribute('open');
        if (e.hasAttribute && e.hasAttribute('hidden') && e.classList.contains('rb-tab-panel')) e.removeAttribute('hidden');
      });
      return c.outerHTML.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
    };
    const cls = (el) => [...el.classList].filter((x) => !/^(is-layout|wp-block|entry-content|flex-1$)/.test(x)).join(' ');
    // Tournament cards: mark each date so the League Lists can update it (key = the card's title).
    document.querySelectorAll('h3 + div.space-y-2 > div.text-sm.font-medium:first-child').forEach((row) => {
      const t = row.lastChild; if (!t || t.nodeType !== 3) return;
      const sp = document.createElement('span'); sp.dataset.rbToken = 'date'; sp.dataset.rbKey = row.parentElement.previousElementSibling.textContent.trim();
      t.replaceWith(sp); sp.append(t);
    });
    // A marker that landed inside escaped text (e.g. a button label) shows as code: keep just its value.
    { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes('<span data-rb-token')) n.nodeValue = n.nodeValue.replace(/<span data-rb-token[^>]*>(.*?)<\/span>/g, '$1'); }
    const main = document.querySelector('main#main-content > div');
    // The footer (added by the site script) brings its own bottom space, so the row keeps only top padding.
    const rowClass = cls(main).replace(/(^|\s)((?:\w+:)?)py-(\S+)/g, '$1$2pt-$3').replace(/\bmin-h-full\b|\bflex-col\b|(^|\s)flex(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
    const entry = main.querySelector('.entry-content');
    const column = (root) => {
      const kids = [...root.children];
      // Column stack classes (space-y-*) become a flex gap between the Beaver Builder modules.
      if (kids.length === 1 && kids[0].children.length >= 2 && kids[0].tagName === 'DIV') return { cls: cls(kids[0]).replace(/(^|\s)((?:\w+:)?)space-y-/g, '$1$2gap-'), modules: [...kids[0].children].map(clean) };
      return { cls: '', modules: kids.map(clean) };
    };
    const nav = main.querySelector('.md\\:w-64');
    if (nav) {
      const wrap = nav.parentElement; const content = entry.closest('.flex-1.min-w-0');
      return { rowClass, section: cls(wrap), cols: [{ cls: cls(nav), modules: [...nav.children].map(clean) }, { cls: cls(content), inner: column(entry) }] };
    }
    return { rowClass, cols: [column(entry)] };
  });
  // Point uploads at the copies in the TeamSnap site's media library.
  let js = JSON.stringify(r).replace(/\/wp-content\/uploads\/\d{4}\/\d{2}\/([\w.-]+)/g, (m, f) => media[f] || m);
  Object.assign(r, JSON.parse(js));
  const title = await p.evaluate(() => document.title.split(' | ')[0]);
  all[pg.slug] = { slug: pg.slug, title, ...r };
  fs.writeFileSync(new URL(`./layouts/${pg.slug}.json`, import.meta.url), JSON.stringify(all[pg.slug], null, 1));
  console.log(pg.slug, JSON.stringify(r).length, r.cols.map((c) => (c.modules || c.inner.modules).length).join('+'));
}
fs.writeFileSync(new URL('./layouts/all.html', import.meta.url), Object.values(all).map((x) => JSON.stringify(x)).join('\n'));
await b.close();
