// Build script: reads the project's markdown and writes the static site to ../dist
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const SITE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SITE, '..');
const DIST = join(ROOT, 'dist');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);

// ---------- helpers ----------
export const slugify = (s) =>
  s.toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\//g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const words = (s) => new Set(slugify(s).split('-').filter((w) => w && w !== 'and'));

// best fuzzy match of a name among candidates (same area), by word overlap
function bestMatch(name, candidates) {
  const exact = candidates.find((c) => slugify(c) === slugify(name));
  if (exact) return exact;
  const a = words(name);
  let best = null, score = 0;
  for (const c of candidates) {
    const b = words(c);
    const inter = [...a].filter((w) => b.has(w)).length;
    const s = inter / Math.max(a.size, b.size);
    if (s > score) { score = s; best = c; }
  }
  return score >= 0.5 ? best : null;
}

const inline = (s) => marked.parseInline(s.trim());

// ---------- zones & areas ----------
const ZONES = [
  { id: 'roots', name: 'Roots', blurb: 'Your inner world', areas: ['Mind', 'Purpose', 'Spirit'] },
  { id: 'trunk', name: 'Trunk', blurb: 'Your body and days', areas: ['Health', 'Time & energy', 'Learning'] },
  { id: 'branches', name: 'Branches', blurb: 'Money, work and home', areas: ['Wealth', 'Work & craft', 'Environment'] },
  { id: 'fruits', name: 'Fruits', blurb: 'People, joy and giving', areas: ['Relationships', 'Joy & play', 'Contribution'] },
];
const REPORT_PATH = {
  Mind: 'research/1-roots/mind/mind-report.md',
  Purpose: 'research/1-roots/purpose/purpose-report.md',
  Spirit: 'research/1-roots/spirit/spirit-report.md',
  Health: 'research/2-trunk/health/health-report.md',
  'Time & energy': 'research/2-trunk/time-and-energy/time-and-energy-report.md',
  Learning: 'research/2-trunk/learning/learning-report.md',
  Wealth: 'research/3-branches/wealth/wealth-report.md',
  'Work & craft': 'research/3-branches/work-and-craft/work-and-craft-report.md',
  Environment: 'research/3-branches/environment/environment-report.md',
  Relationships: 'research/4-fruits/relationships/relationships-report.md',
  'Joy & play': 'research/4-fruits/joy-and-play/joy-and-play-report.md',
  Contribution: 'research/4-fruits/contribution/contribution-report.md',
};
const areaZone = {};
ZONES.forEach((z) => z.areas.forEach((a) => (areaZone[a] = z.id)));

// ---------- roadmap schedule (canonical skill list) ----------
const roadmap = read('framework/expert-roadmap.md');
const TIER_LEN = { Foundation: 8, Builder: 10, Master: 12 };
const cycles = [];
const skills = {};
let tier = null;
for (const line of roadmap.split('\n')) {
  const st = line.match(/^### Stage \d+: (Foundation|Builder|Master)/);
  if (st) { tier = st[1]; continue; }
  const row = line.match(/^\| (\d+) \| (\d+)–(\d+) \| (.+) \|$/);
  if (!row || !tier) continue;
  const n = +row[1];
  const cells = row[4].split(' | ');
  const list = [];
  cells.forEach((cell, zi) => {
    const m = cell.match(/^(.+?) \*\((.+)\)\*$/);
    if (!m) return fail(`roadmap cycle ${n}: bad cell "${cell}"`);
    const [, name, area] = m;
    const slug = slugify(name);
    if (skills[slug]) fail(`duplicate skill ${slug}`);
    if (areaZone[area] !== ZONES[zi].id) fail(`cycle ${n}: ${area} not in zone ${ZONES[zi].name}`);
    skills[slug] = { slug, name, area, zone: areaZone[area], tier, cycle: n };
    list.push(slug);
  });
  cycles.push({ n, tier, length: TIER_LEN[tier], startWeek: +row[2], endWeek: +row[3], skills: list });
}

// ---------- cards ----------
const cardsMd = read('framework/daily-practice-cards.md');
const overrides = JSON.parse(readFileSync(join(SITE, 'overrides.json'), 'utf8'));
const cardBlocks = cardsMd.split(/^#### /m).slice(1);
const KNOWN = { 'When': 'when', 'Every day (15 min)': 'steps', 'Check yourself (Sunday, 1 min)': 'check', 'Done when': 'doneWhen', 'Based on': 'basedOn' };

function pickSlot(when) {
  const t = when.replace(/\*/g, '');
  const tail = t.match(/\b(Morning|Evening)\.?\s*$/);
  if (tail) return tail[1].toLowerCase();
  const lead = t.match(/^(Morning|Evening)\b/);
  const hasM = /Morning/i.test(t), hasE = /Evening/i.test(t);
  if (lead && !(hasM && hasE)) return lead[1].toLowerCase();
  if (hasM && hasE) {
    warnings.push(`slot ambiguous: "${t.slice(0, 80)}"`);
    return (lead ? lead[1] : (t.search(/Morning/i) < t.search(/Evening/i) ? 'Morning' : 'Evening')).toLowerCase();
  }
  if (hasM) return 'morning';
  if (hasE) return 'evening';
  warnings.push(`slot missing: "${t.slice(0, 80)}"`);
  return 'evening';
}

const cardNames = {};
for (const block of cardBlocks) {
  const [head, ...rest] = block.split('\n');
  const h = head.match(/^(.+?)\s*[·\-]\s*(Foundation|Builder|Master)\s*[·\-]\s*Cycle\s*(\d+)/);
  if (!h) { fail(`card heading: ${head}`); continue; }
  const [, name, ctier, ccycle] = h;
  // find skill in that cycle by name
  const cyc = cycles.find((c) => c.n === +ccycle);
  if (!cyc) { fail(`card ${name}: no cycle ${ccycle}`); continue; }
  const match = bestMatch(name, cyc.skills.map((s) => skills[s].name));
  if (!match) { fail(`card "${name}" matches no skill in cycle ${ccycle}`); continue; }
  const sk = skills[slugify(match)];
  if (sk.tier !== ctier) fail(`card ${name}: tier ${ctier} vs roadmap ${sk.tier}`);
  if (sk.card) fail(`two cards for ${sk.slug}`);
  cardNames[sk.slug] = name;

  // group bullets
  const bullets = [];
  for (const line of rest) {
    if (/^- /.test(line)) bullets.push(line.slice(2));
    else if (/^\s+\S/.test(line) && bullets.length) bullets[bullets.length - 1] += '\n' + line.trim();
    else if (line.trim() === '---') break;
  }
  const card = { when: '', slot: '', steps: [], phases: [], check: '', doneWhen: '', basedOn: { level: '', html: '' }, notes: [] };
  for (const b of bullets) {
    const m = b.match(/^\*\*(.+?):?\*\*:?\s*([\s\S]*)$/);
    if (!m) { card.notes.push({ label: '', html: inline(b) }); continue; }
    const label = m[1].replace(/:$/, '').trim();
    const body = m[2].trim();
    const wk = label.match(/^Weeks?\s*(\d+)\s*[–-]\s*(\d+)$/);
    if (wk) { card.phases.push({ from: +wk[1], to: +wk[2], html: inline(body) }); continue; }
    const key = KNOWN[label];
    if (key === 'steps') {
      let parts = body.split('\n').map((s) => s.trim()).filter(Boolean);
      if (parts.length === 1) parts = parts[0].split(/\s+(?=\d+\.\s)/);
      card.steps = parts.map((s) => inline(s.replace(/^\d+\.\s*/, ''))).filter(Boolean);
    } else if (key === 'when') { card.when = body.replace(/\n/g, ' '); }
    else if (key === 'basedOn') {
      const lv = body.match(/^(Tested|Best guess)\.?\s*/i);
      card.basedOn = { level: lv ? (lv[1].toLowerCase().startsWith('t') ? 'Tested' : 'Best guess') : '', html: inline(lv ? body.slice(lv[0].length) : body) };
    } else if (key) { card[key] = inline(body.replace(/\n/g, ' ')); }
    else card.notes.push({ label, html: inline(body.replace(/\n/g, ' ')) });
  }
  card.slot = overrides.slot?.[sk.slug] || pickSlot(card.when);
  card.whenHtml = inline(card.when);
  delete card.when;
  sk.card = card;
}

// ---------- explainer ----------
const simple = read('skills-explained-simply.md');
const areaInfo = {};
for (const sec of simple.split(/^### /m).slice(1)) {
  const rawArea = sec.split('\n')[0].trim();
  const area = Object.keys(areaZone).find((a) => slugify(a) === slugify(rawArea));
  if (!area) continue;
  const blurb = (sec.split('\n')[1] || '').trim();
  const dont = [];
  const dm = sec.match(/\*\*Don't believe this:\*\*\n([\s\S]*?)(?:\n\n|$)/);
  if (dm) dm[1].split('\n').filter((l) => l.startsWith('- ')).forEach((l) => dont.push(inline(l.slice(2))));
  const after = dm ? sec.slice(sec.indexOf(dm[0]) + dm[0].length).trim() : '';
  const help = after && !after.startsWith('---') ? inline(after.split('\n')[0]) : '';
  areaInfo[area] = { blurb, dont, help };
  const areaSkills = Object.values(skills).filter((s) => s.area === area);
  for (const sb of sec.split(/^#### /m).slice(1)) {
    const name = sb.split('\n')[0].trim();
    const m = bestMatch(name, areaSkills.map((s) => s.name));
    if (!m) { fail(`explainer skill "${name}" (${area}) not matched`); continue; }
    const g = (lab) => { const r = sb.match(new RegExp(`\\*\\*${lab}:\\*\\*\\s*(.+)`)); return r ? inline(r[1]) : ''; };
    skills[slugify(m)].simple = { found: g('What scientists found'), tryThis: g('Try this'), sure: g('How sure are we') };
  }
}

// ---------- library ----------
const DOCS = [
  { id: 'how-skills-grow', title: 'How skills grow (simple)', path: 'how-skills-grow-simply.md', group: 'Start here' },
  { id: 'roadmap-simple', title: 'The roadmap (simple)', path: 'expert-roadmap-simply.md', group: 'Start here' },
  { id: 'skills-simple', title: 'Every skill, explained simply', path: 'skills-explained-simply.md', group: 'Start here' },
  { id: 'expert-roadmap', title: 'The expert roadmap', path: 'framework/expert-roadmap.md', group: 'The plan' },
  { id: 'daily-cards', title: 'All 144 practice cards', path: 'framework/daily-practice-cards.md', group: 'The plan' },
  { id: 'skill-map', title: 'Tree of Life skill map', path: 'framework/tree-of-life-skill-map.md', group: 'The plan' },
  { id: 'science-of-skills', title: 'Science of skills', path: 'research/0-science-of-skills/science-of-skills-report.md', group: 'Research' },
  ...Object.entries(REPORT_PATH).map(([area, path]) => ({ id: slugify(area) + '-report', title: `${area} research`, path, group: 'Research', area })),
];

const renderer = new marked.Renderer();
const baseTable = renderer.table.bind(renderer);
renderer.table = (t) => `<div class="table-wrap">${baseTable(t)}</div>`;
renderer.link = function ({ href, title, tokens }) {
  const text = this.parser.parseInline(tokens);
  const ext = /^https?:/.test(href);
  if (!ext && /\.md(#.*)?$/.test(href)) {
    const file = href.replace(/#.*$/, '').split('/').pop();
    const doc = DOCS.find((d) => d.path.endsWith(file));
    if (doc) return `<a href="#/library/${doc.id}">${text}</a>`;
    return `<span>${text}</span>`;
  }
  return `<a href="${href}"${title ? ` title="${title}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
};

rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'library'), { recursive: true });
const search = [];
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

for (const doc of DOCS) {
  const md = read(doc.path);
  const reportSkillNames = doc.area ? Object.values(skills).filter((s) => s.area === doc.area).map((s) => s.name) : [];
  const used = new Set();
  let i = 0;
  renderer.heading = function ({ tokens, depth, text }) {
    const inner = this.parser.parseInline(tokens);
    let id = `s${++i}`;
    if (doc.area && depth === 2) {
      const name = text.split(':')[0];
      const m = bestMatch(name, reportSkillNames);
      if (m && !used.has(m)) { id = slugify(m); used.add(m); skills[id].reportAnchor = id; }
    }
    doc._heads = doc._heads || [];
    doc._heads.push({ id, depth, text: strip(inner) });
    return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
  };
  const html = marked.parse(md, { renderer });
  writeFileSync(join(DIST, 'library', doc.id + '.html'), html);
  // section-level search index
  const parts = html.split(/(?=<h[1-3] id=")/);
  for (const p of parts) {
    const hm = p.match(/^<h[1-3] id="([^"]+)">([\s\S]*?)<\/h[1-3]>/);
    const text = strip(p);
    if (!text) continue;
    search.push({ d: doc.id, a: hm ? hm[1] : '', t: hm ? strip(hm[2]) : doc.title, x: text.slice(0, 4000) });
  }
  doc.size = html.length;
  doc.toc = (doc._heads || []).filter((h) => h.depth === 2).map(({ id, text }) => ({ id, text }));
  delete doc._heads;
}

// ---------- validation ----------
const all = Object.values(skills);
if (all.length !== 144) fail(`expected 144 skills, got ${all.length}`);
if (cycles.length !== 36) fail(`expected 36 cycles, got ${cycles.length}`);
cycles.forEach((c) => c.skills.length !== 4 && fail(`cycle ${c.n} has ${c.skills.length} skills`));
for (const a of Object.keys(areaZone)) {
  const n = all.filter((s) => s.area === a).length;
  if (n !== 12) fail(`area ${a} has ${n} skills`);
}
// schedule formula check
const startWeekFormula = (n) => 1 + cycles.filter((c) => c.n < n).reduce((t, c) => t + c.length, 0) + Math.floor((n - 1) / 3);
cycles.forEach((c) => {
  if (c.startWeek !== startWeekFormula(c.n)) fail(`cycle ${c.n} startWeek ${c.startWeek} != formula ${startWeekFormula(c.n)}`);
  if (c.endWeek - c.startWeek + 1 !== c.length) fail(`cycle ${c.n} length mismatch`);
});
for (const s of all) {
  if (!s.card) { fail(`no card: ${s.slug}`); continue; }
  if (!s.simple) fail(`no simple explanation: ${s.slug}`);
  if (!s.reportAnchor) fail(`no report section: ${s.slug}`);
  const L = TIER_LEN[s.tier];
  const ph = [...s.card.phases].sort((a, b) => a.from - b.from);
  let expect = 1;
  for (const p of ph) { if (p.from !== expect) fail(`${s.slug}: phase gap at week ${expect}`); expect = p.to + 1; }
  if (expect !== L + 1) fail(`${s.slug}: phases end at ${expect - 1}, cycle is ${L}`);
  if (s.card.steps.length < 2 || s.card.steps.length > 5) fail(`${s.slug}: ${s.card.steps.length} steps`);
  if (!s.card.check || !s.card.doneWhen) fail(`${s.slug}: missing check/done`);
}

if (warnings.length) console.log('Warnings:\n  ' + warnings.join('\n  '));
if (errors.length) { console.error('BUILD FAILED:\n  ' + errors.join('\n  ')); process.exit(1); }

// ---------- write ----------
const reviewWeeks = cycles.filter((c) => c.n % 3 === 0).map((c) => c.endWeek + 1);
const content = {
  version: new Date().toISOString(),
  zones: ZONES.map((z) => ({ id: z.id, name: z.name, blurb: z.blurb, areas: z.areas.map(slugify) })),
  areas: Object.fromEntries(Object.keys(areaZone).map((a) => [slugify(a), {
    id: slugify(a), name: a, zone: areaZone[a], report: slugify(a) + '-report', ...areaInfo[a],
    skills: all.filter((s) => s.area === a).sort((x, y) => x.cycle - y.cycle).map((s) => s.slug),
  }])),
  cycles,
  reviewWeeks,
  totalWeeks: Math.max(...reviewWeeks, ...cycles.map((c) => c.endWeek)),
  skills: Object.fromEntries(all.map((s) => [s.slug, { ...s, area: slugify(s.area) }])),
  docs: DOCS.map(({ id, title, group, size, toc }) => ({ id, title, group, size, toc })),
};
writeFileSync(join(DIST, 'content.json'), JSON.stringify(content));
writeFileSync(join(DIST, 'search.json'), JSON.stringify(search));
cpSync(join(SITE, 'src'), DIST, { recursive: true });

// service worker cache version
const swPath = join(DIST, 'sw.js');
if (existsSync(swPath)) writeFileSync(swPath, readFileSync(swPath, 'utf8').replace('__VERSION__', content.version));

const tested = all.filter((s) => s.card.basedOn.level === 'Tested').length;
console.log(`OK: ${all.length} skills / ${cycles.length} cycles / ${DOCS.length} docs / ${search.length} search sections · ${tested} tested cards · ${content.totalWeeks} weeks`);
