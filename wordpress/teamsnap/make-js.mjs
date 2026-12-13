// Build build/rb.js: icon set + logos + site chrome + page behaviour (from the WordPress plugin).
import fs from 'fs';
const here = (p) => new URL(p, import.meta.url);
const iconDir = here('../riverton-league/icons/');
const icons = {};
for (const f of fs.readdirSync(iconDir)) {
  icons[f.replace('.svg', '')] = fs.readFileSync(new URL(f, iconDir), 'utf8').replace(/<!--.*?-->/gs, '').replace(/\s*class="[^"]*"/, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
}
const logos = JSON.parse(fs.readFileSync(here('./logos.json')));
const out = '/* Riverton Baseball site script (built by wordpress/teamsnap/make-js.mjs). */\n'
  + 'if (!window.RB_LOADED) { window.RB_LOADED = true;\n'
  + 'window.RB_ICONS=' + JSON.stringify(icons) + ';\nwindow.RB_LOGOS=' + JSON.stringify(logos) + ';\n'
  + fs.readFileSync(here('./chrome/chrome.js'), 'utf8') + '\n'
  + fs.readFileSync(here('./chrome/slots.js'), 'utf8') + '\n'
  + fs.readFileSync(here('./chrome/lists.js'), 'utf8') + '\n'
  // In Beaver Builder, show every tab's text so all of it can be edited.
  + fs.readFileSync(here('../riverton-league/assets/view.js'), 'utf8').replace("$$( '.rb-tabs' ).forEach(", () => "( window.RB_EDIT ? [] : $$( '.rb-tabs' ) ).forEach(") + '\n}\n';
if (!out.includes('window.RB_EDIT ? []')) throw new Error('tabs hook not found');
fs.writeFileSync(here('./build/rb.js'), out);
console.log('rb.js', out.length);
