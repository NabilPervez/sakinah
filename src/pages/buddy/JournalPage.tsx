import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BuddyHeader from '../../components/BuddyHeader';
import { Toast } from '../../components/Toast';
import { useToast } from '../../hooks/useToast';
import { db, addJournalNote } from '../../data/db';
import { getTodayDateString } from '../../store/useAppStore';
import '../../buddy.css';

interface Entry { at: number; kind: string; text: string; soft?: boolean; to?: string }

const PROMPTS = [
  { to: '/reflect/gratitude', title: 'Gratitude.', meta: 'Three things · 2 min' },
  { to: '/reflect/ledger', title: 'Effort ledger.', meta: 'Tried · handed over' },
  { to: '/faith/two-halves', title: 'Two halves.', meta: 'One sabr, one shukr' },
  { to: '/reflect/muhasabah', title: 'Muhasabah.', meta: 'Intention · review' },
  { to: '/faith/mercies', title: 'Mercies.', meta: 'When He came through' },
  { to: '/reflect/quick', title: 'Reframe it.', meta: '1 min' },
];

function shiftDate(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Everything written on one day, from every tool, as one timeline. */
async function loadDay(date: string): Promise<Entry[]> {
  const [checkIns, notes, muh, grat, eff, audits, quick] = await Promise.all([
    db.checkIns.where('date').equals(date).toArray(),
    db.journalNotes.where('date').equals(date).toArray(),
    db.muhasabah.where('date').equals(date).first(),
    db.gratitudes.where('date').equals(date).first(),
    db.efforts.where('date').equals(date).first(),
    db.nightAudits.where('date').equals(date).toArray(),
    db.quickReframes.where('date').equals(date).toArray(),
  ]);
  const out: Entry[] = [
    ...checkIns.map((c) => ({ at: c.timestamp, kind: `Check-in · ${c.mood} ${c.anxietyLevel}`, text: c.notes, soft: true })),
    ...notes.map((n) => ({ at: n.createdAt, kind: 'Note', text: n.text })),
    ...audits.map((a) => ({ at: a.createdAt, kind: 'Two halves', text: [a.sabr && `Sabr: ${a.sabr}`, a.shukr && `Shukr: ${a.shukr}`].filter(Boolean).join(' · '), to: '/faith/two-halves' })),
    ...quick.map((q) => ({ at: q.createdAt, kind: 'Reframe', text: q.reframe || q.happened, to: '/reflect/quick' })),
  ];
  if (muh) {
    if (muh.intention) out.push({ at: muh.createdAt, kind: 'Intention', text: muh.intention, to: '/reflect/muhasabah' });
    const review = [muh.well, muh.release].filter(Boolean).join(' · ');
    if (review) out.push({ at: muh.createdAt + 1, kind: 'Muhasabah', text: review, to: '/reflect/muhasabah' });
  }
  if (grat && grat.items.some(Boolean)) out.push({ at: grat.createdAt, kind: 'Gratitude', text: grat.items.filter(Boolean).join(' · '), to: '/reflect/gratitude' });
  if (eff && eff.entries.some(Boolean)) out.push({ at: eff.createdAt, kind: 'Effort ledger', text: eff.entries.filter(Boolean).join(' · '), to: '/reflect/ledger' });
  return out.sort((a, b) => b.at - a.at);
}

export default function JournalPage() {
  const today = getTodayDateString();
  const [date, setDate] = useState(today);
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [line, setLine] = useState('');
  const [kind, setKind] = useState('All');
  const { toast, showToast } = useToast();

  useEffect(() => { let live = true; loadDay(date).then((e) => { if (live) setEntries(e); }); return () => { live = false; }; }, [date]);

  const save = async () => {
    const text = line.trim();
    if (!text) return;
    await addJournalNote({ text, createdAt: Date.now(), date: today });
    setLine('');
    setDate(today);
    setEntries(await loadDay(today));
    showToast('Saved');
  };

  const kinds = entries ? ['All', ...Array.from(new Set(entries.map((e) => e.kind.split(' · ')[0])))] : ['All'];
  const shown = entries?.filter((e) => kind === 'All' || e.kind.startsWith(kind)) ?? null;
  const isToday = date === today;
  const label = isToday ? 'today' : new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <>
      <BuddyHeader />
      <div className="bd">
        <div className="bd-head">
          <p className="bd-lab">Journal · {label}</p>
          <h1 className="bd-h1">Your day, in your words. <span className="bd-mut">Every tool, one timeline.</span></h1>
        </div>

        <div className="bd-row" style={{ gap: 8 }}>
          <label htmlFor="j-line" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Write a line</label>
          <input id="j-line" className="bd-field" value={line} onChange={(e) => setLine(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') save(); }} placeholder="Write a line…" />
          <button className="bd-send" onClick={save} disabled={!line.trim()} aria-label="Save to journal">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }} aria-hidden="true">arrow_forward</span>
          </button>
        </div>

        <nav className="bd-grid" aria-label="Guided journals">
          {PROMPTS.map((p) => (
            <Link key={p.to} to={p.to} className="bd-prompt"><b>{p.title}</b><span className="bd-sm bd-mut">{p.meta}</span></Link>
          ))}
        </nav>

        <div className="bd-between">
          <button className="bd-link" onClick={() => { setDate(shiftDate(date, -1)); setKind('All'); }}>‹ Earlier</button>
          <input type="date" className="bd-date" aria-label="Jump to a day" value={date} max={today} onChange={(e) => { if (e.target.value) { setDate(e.target.value); setKind('All'); } }} />
          <button className="bd-link" disabled={isToday} style={{ visibility: isToday ? 'hidden' : 'visible' }} onClick={() => { setDate(shiftDate(date, 1)); setKind('All'); }}>Later ›</button>
        </div>

        {kinds.length > 2 && (
          <div className="bd-chips" role="tablist" aria-label="Filter entries">
            {kinds.map((k) => <button key={k} role="tab" aria-selected={kind === k} className={`bd-chip${kind === k ? ' on' : ''}`} onClick={() => setKind(k)}>{k}</button>)}
          </div>
        )}

        {entries && entries.length === 0 && (
          <div className="bd-card bd-tint">
            <p className="bd-sm" style={{ color: 'var(--accent-800)' }}>{isToday ? 'Nothing yet today. One line is enough to start.' : 'Nothing written this day.'}</p>
          </div>
        )}
        {shown && shown.length > 0 && (
          <ol className="bd-tl">
            {shown.map((e, i) => (
              <li key={`${e.at}-${i}`} className="bd-ev">
                <span className="bd-ev-t">{new Date(e.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
                <span className="bd-rail" aria-hidden="true"><i className={e.soft ? 'soft' : ''} /><b /></span>
                <div className="bd-ev-body">
                  {e.to ? <Link to={e.to} className="bd-kind" style={{ textDecoration: 'none' }}>{e.kind}</Link> : <span className="bd-kind">{e.kind}</span>}
                  {e.text && <p className={`bd-sm${e.soft ? ' bd-mut' : ''}`}>{e.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
      <Toast message={toast.message} show={toast.show} />
    </>
  );
}
