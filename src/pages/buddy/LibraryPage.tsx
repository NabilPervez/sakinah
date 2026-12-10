import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import BuddyHeader from '../../components/BuddyHeader';
import '../../buddy.css';

interface Item { to: string; title: string; meta: string; blurb: string; hot?: boolean }
interface Shelf { label: string; items: Item[] }

/** Every tool in the app, shelved by the moment you'd reach for it. Replaces the Practice, Faith and Reflect hubs. */
const SHELVES: Shelf[] = [
  { label: 'In the moment', items: [
    { to: '/practice?open=breathe', title: 'Box breathing.', meta: '2 min', blurb: 'breathe calm panic anxiety', hot: true },
    { to: '/faith/thought-check', title: 'Thought check.', meta: '1 min', blurb: 'bad muslim doomed despair trap' },
    { to: '/faith/camel', title: 'Tie your camel.', meta: '1 min', blurb: 'fear worry prepare tawakkul' },
    { to: '/faith/duas', title: 'Du’a by need.', meta: '120 du’as', blurb: 'dua anxiety distress hope' },
    { to: '/reflect/cards', title: 'Reframe cards.', meta: '20 sec', blurb: 'reframe moment situation' },
    { to: '/practice?open=affirmations', title: 'Affirm and cope.', meta: '3 min', blurb: 'affirmations coping skills' },
    { to: '/faith/tawbah', title: 'Tawbah reset.', meta: '1 min', blurb: 'sin guilt repent' },
    { to: '/sos', title: 'SOS reset.', meta: 'Now', blurb: 'emergency panic attack' },
  ] },
  { label: 'Qur’an & dhikr', items: [
    { to: '/faith/quran', title: 'Today’s passage.', meta: '15 min', blurb: 'quran plan read' },
    { to: '/faith/listen', title: 'Listen.', meta: '114 surahs', blurb: 'recitation audio quran' },
    { to: '/faith/dhikr', title: 'Dhikr.', meta: 'Counter', blurb: 'tasbih adhkar remembrance' },
    { to: '/faith/names', title: 'Names of Allah.', meta: '99', blurb: 'asma ul husna names' },
  ] },
  { label: 'Be present', items: [
    { to: '/practice', title: 'Observe an object.', meta: '3× a day', blurb: 'mindfulness present body focus' },
    { to: '/practice', title: 'Back to it.', meta: 'Reset', blurb: 'distraction focus task' },
    { to: '/practice', title: 'Catch a judgment.', meta: 'Notice', blurb: 'judging judgment' },
  ] },
  { label: 'Write it out', items: [
    { to: '/reflect/quick', title: 'Reframe it.', meta: '1 min', blurb: 'reframe what happened' },
    { to: '/reflect/reframe', title: 'Guided reframe.', meta: '5 min', blurb: 'harsh thought merciful' },
    { to: '/reflect/gratitude', title: 'Gratitude journal.', meta: '2 min', blurb: 'thankful shukr' },
    { to: '/reflect/ledger', title: 'Effort ledger.', meta: '3 min', blurb: 'effort tried hand over' },
    { to: '/reflect/muhasabah', title: 'Muhasabah.', meta: '3 min', blurb: 'intention review night' },
    { to: '/faith/two-halves', title: 'Two halves.', meta: 'Night', blurb: 'sabr shukr audit' },
    { to: '/faith/mercies', title: 'Mercies journal.', meta: 'Hope', blurb: 'mercy hope remember' },
  ] },
  { label: 'Understand the why', items: [
    { to: '/faith/foundations', title: 'Return to mercy.', meta: '6 beliefs', blurb: 'despair foundations beliefs' },
    { to: '/faith/deliverances', title: 'The Deliverances.', meta: '10 books', blurb: 'ghazali munjiyat' },
    { to: '/faith/shifts', title: 'Mindset shifts.', meta: '5', blurb: 'mindset from to' },
    { to: '/faith/study', title: 'Study.', meta: '6 lessons', blurb: 'fear tawakkul qadr lessons' },
    { to: '/faith/home', title: 'Akhlaq & routine.', meta: 'Home', blurb: 'gentleness marriage prayer' },
  ] },
  { label: 'Weekly', items: [
    { to: '/reflect/pillars', title: 'Four pillars.', meta: 'Fridays', blurb: 'community purpose charity story' },
    { to: '/progress/signs', title: 'Weekly signs.', meta: 'Check', blurb: 'signs progress week' },
  ] },
];

// Recently opened tools (2026-12-10: less scrolling, find things fast). Per-device, best effort.
const RECENT_KEY = 'sakinah:library-recent';
const readRecent = (): string[] => { try { return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]'); } catch { return []; } };
const itemKey = (i: Item) => `${i.to}|${i.title}`;
const ALL_ITEMS = SHELVES.flatMap((s) => s.items);

export default function LibraryPage() {
  const [q, setQ] = useState('');
  const [shelf, setShelf] = useState<string>('All');
  const [recent, setRecent] = useState<string[]>(readRecent);
  const query = q.trim().toLowerCase();
  const shelves = useMemo(() => {
    if (query) return SHELVES.map((s) => ({ ...s, items: s.items.filter((i) => `${i.title} ${i.blurb} ${s.label}`.toLowerCase().includes(query)) })).filter((s) => s.items.length);
    return shelf === 'All' ? SHELVES : SHELVES.filter((s) => s.label === shelf);
  }, [query, shelf]);
  const recentItems = recent.map((k) => ALL_ITEMS.find((i) => itemKey(i) === k)).filter(Boolean) as Item[];
  const remember = (i: Item) => {
    const next = [itemKey(i), ...recent.filter((k) => k !== itemKey(i))].slice(0, 4);
    setRecent(next);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
  };
  const tile = (i: Item) => (
    <Link key={`${i.to}-${i.title}`} to={i.to} onClick={() => remember(i)} className={`bd-tile${i.hot ? ' hot' : ''}`}><b>{i.title}</b><span>{i.meta}</span></Link>
  );

  return (
    <>
      <BuddyHeader />
      <div className="bd">
        <div className="bd-head">
          <p className="bd-lab">Library</p>
          <h1 className="bd-h1">Every tool, shelved. <span className="bd-mut">Pick by moment.</span></h1>
        </div>
        <label className="bd-search">
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--ink-2)' }} aria-hidden="true">search</span>
          <input type="search" aria-label="Search tools" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: du’a, sleep, fear…" />
        </label>
        {!query && (
          <div className="bd-chips" role="tablist" aria-label="Shelves">
            {['All', ...SHELVES.map((x) => x.label)].map((l) => (
              <button key={l} role="tab" aria-selected={shelf === l} className={`bd-chip${shelf === l ? ' on' : ''}`} onClick={() => setShelf(l)}>{l}</button>
            ))}
          </div>
        )}
        {!query && shelf === 'All' && recentItems.length > 0 && (
          <section className="bd-shelf" aria-label="Recent">
            <h2>Recent</h2>
            <div className="bd-grid">{recentItems.map(tile)}</div>
          </section>
        )}
        {shelves.length === 0 && <p className="bd-sm bd-mut">Nothing matches “{q}”.</p>}
        {shelves.map((s) => (
          <section key={s.label} className="bd-shelf" aria-label={s.label}>
            <div className="bd-between"><h2>{s.label}</h2><span className="bd-sm bd-mut">{s.items.length}</span></div>
            <div className="bd-grid">{s.items.map(tile)}</div>
          </section>
        ))}
      </div>
    </>
  );
}
