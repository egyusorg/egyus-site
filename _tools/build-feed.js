/* Builds the shared content feed for egyus.org and the EGYus app.
   Usage (from the site folder):  node _tools/build-feed.js
   Reads  : news-data.js, gallery-data.js, team.html, _tools/site-facts.json   (the only places content is edited)
   Writes : assets/feed/<name>.json and <name>.js for news, events, team, gallery (+ index.json)
           .js files set window.EGY_FEED.<name>, so the app can load them with a <script> tag (no CORS needed)
   Live at: https://egyus.org/assets/feed/<name>.json  (deployed with the site) */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const BASE = 'https://egyus.org/';
const abs = (p) => !p ? '' : /^https?:/.test(p) ? p : BASE + p.replace(/^\//, '');
const load = (f) => { const w = {}; new Function('window', fs.readFileSync(path.join(root, f), 'utf8'))(w); return w; };

const items = load('news-data.js').EGY_NEWS.filter(n => !n.sample).map(n => ({
  kind: n.k, date: n.d || '', title: { en: n.t || '', ar: n.ta || '' }, text: { en: n.x || '', ar: n.xa || '' },
  image: abs(n.img), share: abs(n.share), photos: (n.photos || []).map(abs),
  credit: { en: n.credit || '', ar: n.credita || '' }, link: n.link || '', where: n.where || '',
  page: n.page ? abs(n.page) : ''
}));

const html = fs.readFileSync(path.join(root, 'team.html'), 'utf8');
const a = html.indexOf("var W='West Coast Team'"), b = html.indexOf('function face(');
if (a < 0 || b < 0) throw new Error('roster block not found in team.html');
const t = new Function('root', html.slice(a, b) + ';return {TEAM:TEAM,AR:AR,ARS:ARS};')({ lang: 'en' });
const team = t.TEAM.map(m => ({
  name: m[0], role: m[1], group: m[2], city: m[3], bio: m[4], photo: abs(m[5]), order: m[6], state: m[7],
  section: m[8], sectionLabel: m[9]
}));

const g = load('gallery-data.js');
const gallery = (g.EGY_GALLERY || []).map(r => ({ image: abs('assets/' + r[0]), album: r[1], caption: { en: r[2] || '', ar: r[3] || '' }, slideshow: !!r[4] }));

const out = path.join(root, 'assets', 'feed'); fs.mkdirSync(out, { recursive: true });
const gen = new Date().toISOString();
const w = (n, key, arr, extra) => { const obj = Object.assign({ generated: gen, count: arr.length }, extra || {}, { [key]: arr });
  fs.writeFileSync(path.join(out, n + '.json'), JSON.stringify(obj, null, 1));
  fs.writeFileSync(path.join(out, n + '.js'), 'window.EGY_FEED=window.EGY_FEED||{};window.EGY_FEED.' + n + '=' + JSON.stringify(obj) + ';\n'); };
w('news', 'items', items.filter(i => i.kind !== 'event'));
w('events', 'items', items.filter(i => i.kind === 'event'));
const facts = JSON.parse(fs.readFileSync(path.join(__dirname, 'site-facts.json'), 'utf8'));
const memberStates = new Set(team.map(m => m.state).filter(Boolean));
const litStates = new Set([...memberStates, ...facts.presenceStates]).size;
if (litStates !== facts.stats.states) console.warn('WARNING: member states + presence states = ' + litStates + ' but stats.states = ' + facts.stats.states);
w('team', 'members', team, { states: t.ARS || {}, ar: t.AR || {}, presence: facts.presenceStates, stats: { members: team.length, states: facts.stats.states, reps: facts.stats.reps } });
w('gallery', 'photos', gallery, { albums: g.EGY_GALLERY_ALBUMS || g.EGY_ALBUMS || [] });
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify({ generated: gen, feeds: ['news', 'events', 'team', 'gallery'].map(n => BASE + 'assets/feed/' + n + '.json') }, null, 1));
console.log('news+media', items.filter(i => i.kind !== 'event').length, '| events', items.filter(i => i.kind === 'event').length, '| team', team.length, '| gallery', gallery.length);
