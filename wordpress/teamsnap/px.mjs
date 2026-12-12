// The TeamSnap theme sets html { font-size: 10px }, so rem units would shrink everything.
// Convert every rem value in build/rb.css to px at the usual 16px base.
import fs from 'fs';
const f = new URL('./build/rb.css', import.meta.url);
const css = fs.readFileSync(f, 'utf8').replace(/(-?\d*\.?\d+)rem\b/g, (m, n) => `${+(parseFloat(n) * 16).toFixed(3)}px`);
fs.writeFileSync(f, css);
console.log('rem left:', (css.match(/\drem\b/g) || []).length);
