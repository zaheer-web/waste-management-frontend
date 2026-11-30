// Validates every page: title 50–60, description 150–160, 20–25 keywords, 2–3 focus keywords.
// Usage: npm run seo:check
import { listIndexablePages, buildSeo } from '../src/config/seo.js';
let bad = 0;
for (const p of listIndexablePages()) {
  const s = buildSeo({ page: p.key });
  const issues = [];
  if (s.title.length < 50 || s.title.length > 60) issues.push(`title ${s.title.length}`);
  if (s.description.length < 150 || s.description.length > 160) issues.push(`description ${s.description.length}`);
  if (s.keywords.length < 20 || s.keywords.length > 25) issues.push(`keywords ${s.keywords.length}`);
  if (s.focus.length < 2 || s.focus.length > 3) issues.push(`focus ${s.focus.length}`);
  console.log(`${issues.length ? '✗' : '✓'} ${p.path.padEnd(42)} title:${s.title.length} desc:${s.description.length} kw:${s.keywords.length} focus:${s.focus.length} ${issues.join(', ')}`);
  if (issues.length) bad++;
}
process.exit(bad ? 1 : 0);
