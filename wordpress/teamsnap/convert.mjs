// Turn layouts/<slug>.json (one HTML module per block) into layouts/bb/<slug>.json, where text
// blocks become Beaver Builder "Text Editor" (rich-text) modules that board members can edit
// without HTML. Each block is first made safe for WordPress's visual editor (TinyMCE):
//  - inline SVG icons (TinyMCE deletes them) become <i class="rb-ic rb-ic-N"> drawn by CSS masks
//  - empty decorative spans get &nbsp; (TinyMCE deletes empty inline tags)
//  - block tags inside links become spans (TinyMCE breaks such links apart)
// then passed through TinyMCE itself, so saving in the editor without changes changes nothing.
// Blocks with forms, live lists, embeds or the About section menu stay HTML modules.
// Also writes icons.css (one mask class per icon). Needs local WP on :8080 with editor-test.php.
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
import crypto from 'crypto';

const dir = new URL('./layouts/', import.meta.url);
const outDir = new URL('./layouts/bb/', import.meta.url);
fs.mkdirSync(outDir, { recursive: true });
const pages = JSON.parse(fs.readFileSync(new URL('./pages.json', import.meta.url)));

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://localhost:8080/?edtest=1');
await page.waitForFunction(() => window.tinymce && tinymce.get('rbtest') && tinymce.get('rbtest').initialized);
await page.addScriptTag({ content: prep.toString() });

const icons = new Map(); // svg markup -> name
const report = [];

for (const { slug } of pages) {
  const layout = JSON.parse(fs.readFileSync(new URL(`${slug}.json`, dir)));
  let n = 0;
  const convertCol = async (col) => {
    const out = [];
    for (const html of col.modules || []) {
      const r = await page.evaluate(([h, b]) => prep(h, b), [html, `${slug}-${++n}`]);
      for (const s of r.svgs) if (!icons.has(s)) icons.set(s, 'rb-ic-' + crypto.createHash('sha1').update(s).digest('hex').slice(0, 8));
      let h = r.html;
      for (const s of r.svgs) h = h.split(`__ICON:${r.svgs.indexOf(s)}__`).join(icons.get(s));
      if (r.keepHtml) { out.push({ type: 'html', html: h, why: r.keepHtml }); continue; }
      const t = await page.evaluate(roundTrip, h);
      if (!t.stable) throw new Error(`${slug}: block not stable in TinyMCE`);
      if (t.diff) console.log('DIFF', slug, t.diff);
      out.push({ type: 'rich-text', html: t.html });
      for (const sl of r.slots) out.push({ type: 'html', html: sl.html, why: sl.why, cls: `rb-slot-src rb-slot-${sl.id}` });
    }
    return out;
  };
  const cols = [];
  for (const col of layout.cols) {
    const c = { ...col }; if (col.modules) c.modules = await convertCol(col);
    if (col.inner) c.inner = { ...col.inner, modules: await convertCol(col.inner) };
    cols.push(c);
  }
  fs.writeFileSync(new URL(`${slug}.json`, outDir), JSON.stringify({ ...layout, cols }, null, 1));
  const all = cols.flatMap((c) => [...(c.modules || []), ...(c.inner ? c.inner.modules : [])]);
  report.push(`${slug}: ${all.filter((m) => m.type === 'rich-text').length} editable, ${all.filter((m) => m.type === 'html').length} code (${all.filter((m) => m.type === 'html').map((m) => m.why).join(', ')})`);
}

// Icon CSS: masks need an opaque colour, and base64 keeps "<" out of the CSS (WordPress refuses it).
let css = '.rb-root .rb-ic{display:block;flex-shrink:0;width:1.5rem;height:1.5rem;font-size:0;line-height:0;font-style:normal;vertical-align:middle;background-color:currentColor;-webkit-mask:var(--rb-ic) center/contain no-repeat;mask:var(--rb-ic) center/contain no-repeat}\n';
for (const [svg, name] of icons) {
  const s = svg.replace(/currentColor/g, '#000').replace(/<svg/, '<svg xmlns="http://www.w3.org/2000/svg"').replace(/ xmlns="[^"]*"(?=[^>]* xmlns=)/, '');
  css += `.rb-root .${name}{--rb-ic:url("data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}")}\n`;
}
fs.writeFileSync(new URL('./icons.css', import.meta.url), css);
console.log(report.join('\n'));
console.log(`${icons.size} icons`);
await browser.close();

// ---- run in the page ----
function prep(html, slotBase) {
  const d = document.createElement('div');
  d.innerHTML = html;
  // Anchor for /pitchingcalculator/ (old address) -> /rules/?open=pitching-calculator.
  d.querySelectorAll('details').forEach((x) => {
    const sm = x.querySelector('summary');
    if (sm && /^\s*Pitching Rest Calculator\s*$/.test(sm.textContent) && !x.id) x.id = 'pitching-calculator';
  });
  // Leftover React-style links (#/page) -> real addresses.
  d.querySelectorAll('a[href^="#/"]').forEach((a) => {
    const [p, q] = a.getAttribute('href').slice(1).split('?');
    a.setAttribute('href', p.replace(/\/?$/, '/') + (q ? '?' + q : ''));
    a.removeAttribute('data-discover');
  });
  const has = (sel) => d.querySelector(sel);
  let keepHtml = '';
  const slots = [];
  if (has('[aria-current]') || /About Us Hub/.test(d.textContent)) keepHtml = 'section menu';
  else {
    // Interactive or live parts become separate code blocks; the text around them stays editable.
    const unitSel = '[data-rb-calc],[data-rb-finder],[data-rb-search],[data-rb-list]';
    const units = [...d.querySelectorAll(unitSel + ',iframe,form,script')]
      .map((el) => el.closest(unitSel) || (el.tagName === 'IFRAME' ? el.parentElement : el))
      .filter((el, i, a) => a.indexOf(el) === i && !a.some((o) => o !== el && o.contains(el)));
    if (units.length) {
      const probe = d.cloneNode(true);
      [...probe.querySelectorAll(unitSel + ',iframe,form,script')].forEach((el) => el.remove());
      const kinds = units.map((u) => u.matches('[data-rb-list]') ? 'live list' : u.querySelector('iframe') || u.tagName === 'IFRAME' ? 'embed' : 'form');
      if (probe.textContent.replace(/\s+/g, ' ').trim().length < 20 || units.some((u) => u === d.firstElementChild && d.children.length === 1)) keepHtml = kinds.join('+');
      else units.forEach((u, n) => {
        const id = `${slotBase}-${n + 1}`;
        slots.push({ id, html: u.outerHTML, why: kinds[n] });
        const ph = document.createElement('div');
        ph.className = 'rb-slot';
        ph.setAttribute('data-rb-slot', id);
        ph.innerHTML = '&nbsp;';
        u.replaceWith(ph);
      });
    }
  }
  const svgs = [];
  d.querySelectorAll('svg').forEach((svg) => {
    const cls = (svg.getAttribute('class') || '').split(/\s+/).filter((c) => c && c !== 'rb-icon');
    const c = svg.cloneNode(true);
    ['class', 'aria-hidden', 'focusable'].forEach((a) => c.removeAttribute(a));
    const s = c.outerHTML;
    if (!svgs.includes(s)) svgs.push(s);
    if (keepHtml) return;
    const i = document.createElement('i');
    i.className = ['rb-ic', `__ICON:${svgs.indexOf(s)}__`, 'rb-icon', ...cls].join(' ');
    i.setAttribute('aria-hidden', 'true');
    i.innerHTML = '&nbsp;';
    svg.replaceWith(i);
  });
  if (!keepHtml) {
    // Block tags inside links -> spans that keep the same box.
    d.querySelectorAll('a').forEach((a) => {
      [...a.querySelectorAll('div,p,h1,h2,h3,h4,h5,h6,figure,section')].reverse().forEach((el) => {
        const s = document.createElement('span');
        for (const at of el.attributes) s.setAttribute(at.name, at.value);
        const cl = s.classList;
        const disp = ['block', 'flex', 'grid', 'inline-block', 'inline-flex', 'inline', 'hidden', 'contents', 'table'];
        if (!disp.some((x) => cl.contains(x))) cl.add('block');
        s.innerHTML = el.innerHTML;
        el.replaceWith(s);
      });
    });
    // Description lists with wrapper divs fall apart in TinyMCE; plain divs look the same here.
    [...d.querySelectorAll('dl,dt,dd')].reverse().forEach((el) => {
      const v = document.createElement('div');
      for (const at of el.attributes) v.setAttribute(at.name, at.value);
      v.innerHTML = el.innerHTML;
      el.replaceWith(v);
    });
    d.querySelectorAll('span').forEach((el) => { if (!el.attributes.length) el.className = 'rb-t'; });
    d.querySelectorAll('span,i,b,strong,em').forEach((el) => {
      if (!el.childNodes.length) el.innerHTML = '&nbsp;';
    });
  }
  return { html: d.innerHTML, svgs, keepHtml, slots };
}

function roundTrip(html) {
  const ed = tinymce.get('rbtest');
  ed.setContent(html);
  const a = ed.getContent();
  ed.setContent(a);
  const b = ed.getContent();
  const ser = (n) => { if (n.nodeType === 3) { const t = n.data.replace(/[\s\u00a0]+/g, ' '); return t.trim() ? t : ''; }
    if (n.nodeType !== 1) return '';
    const at = [...n.attributes].filter((x) => !['decoding', 'loading'].includes(x.name)).map((x) => x.name + '="' + x.value + '"').sort().join(' ');
    return '<' + n.localName + (at ? ' ' + at : '') + '>' + [...n.childNodes].map(ser).join('') + '</' + n.localName + '>'; };
  const norm = (h) => { const d = document.createElement('div'); d.innerHTML = h; return [...d.childNodes].map(ser).join('').replace(/ +/g, ' ').replace(/^<p>(.*)<\/p>$/, '$1'); };
  const x = norm(html), y = norm(a); let k = 0; while (k < x.length && x[k] === y[k]) k++;
  return { html: a, stable: a === b, diff: x === y ? '' : x.slice(Math.max(0, k - 100), k + 100) + '\n   => ' + y.slice(Math.max(0, k - 100), k + 100) };
}
