import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import BuddyHeader from '../../components/BuddyHeader';
import { Toast } from '../../components/Toast';
import { useToast } from '../../hooks/useToast';
import { useAppStore, getTodayDateString } from '../../store/useAppStore';
import { TASKS_BY_PHASE, type Phase } from '../../data/checklist';
import { getChecklistDay, saveChecklistDay, addCheckIn, addJournalNote, db, type CheckIn } from '../../data/db';
import { MOODS } from '../../data/constants';
import { PHASES, phaseNow, ROUTINE_NAME, nextTask, greeting } from '../../data/buddy';
import '../../buddy.css';

const SUBLINE: Record<Phase, string> = {
  morning: 'Let’s reset, one step at a time.',
  afternoon: 'Keep the calm going.',
  evening: 'You showed up today. Now let it go.',
};
const JOURNAL_PROMPT: Record<Phase, string> = {
  morning: 'What are you carrying into today?',
  afternoon: 'What went better than you feared this morning?',
  evening: 'One thing you’re letting go of tonight.',
};
const QUICK_MOODS = ['Calm', 'Tired', 'Restless', 'Anxious'];
const THREE_HOURS = 3 * 60 * 60 * 1000;

const skipKey = (date: string) => `sakinah-skipped-${date}`;
const stamp = () => Date.now();

export default function TodayPage() {
  const today = getTodayDateString();
  const [params] = useSearchParams();
  const linked = params.get('phase') as Phase | null;
  const phase: Phase = linked && PHASES.includes(linked) ? linked : phaseNow();
  const { currentStreak, updateStreak } = useAppStore();
  const { toast, showToast } = useToast();

  const [done, setDone] = useState<string[]>([]);
  const [dayId, setDayId] = useState<number>();
  const [skipped, setSkipped] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(skipKey(today)) ?? '[]'); } catch { return []; }
  });
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState('');
  const [openedAt] = useState(stamp);

  useEffect(() => { updateStreak(); }, [updateStreak]);
  useEffect(() => {
    getChecklistDay(today).then((d) => { if (d) { setDone(d.completedTaskIds); setDayId(d.id); } });
    db.checkIns.where('date').equals(today).sortBy('timestamp').then(setCheckIns);
  }, [today]);
  useEffect(() => { localStorage.setItem(skipKey(today), JSON.stringify(skipped)); }, [skipped, today]);

  const tasks = TASKS_BY_PHASE[phase];
  const next = nextTask(phase, done, skipped);
  const doneInPhase = tasks.filter((t) => done.includes(t.id)).length;
  const stepIndex = next ? tasks.indexOf(next) : tasks.length;
  const minutesLeft = Math.max(2, (tasks.length - doneInPhase) * 3);
  const lastCheckIn = checkIns[checkIns.length - 1];
  const needsCheckIn = !lastCheckIn || openedAt - lastCheckIn.timestamp > THREE_HOURS;
  const nextPhase = PHASES[PHASES.indexOf(phase) + 1];
  const weekday = useMemo(() => new Date().toLocaleDateString(undefined, { weekday: 'long' }), []);

  const persist = useCallback((ids: string[]) => {
    saveChecklistDay({ date: today, completedTaskIds: ids }, dayId).then((id) => { if (!dayId) setDayId(id); });
  }, [today, dayId]);

  const complete = () => {
    if (!next) return;
    const ids = [...done, next.id];
    setDone(ids);
    persist(ids);
    if (!nextTask(phase, ids, skipped)) { setPlaying(false); showToast(`${ROUTINE_NAME[phase]} done ✓`); }
    else showToast('Nice work ✓');
    window.scrollTo({ top: 0 });
  };
  const skip = () => {
    if (!next) return;
    const s = [...skipped, next.id];
    setSkipped(s);
    if (!nextTask(phase, done, s)) setPlaying(false);
    window.scrollTo({ top: 0 });
  };

  const quickCheckIn = async (label: string) => {
    const mood = MOODS.find((m) => m.label === label)!;
    const entry = { timestamp: stamp(), date: today, mood: mood.label, moodIcon: mood.icon, anxietyLevel: mood.defaultAnxietyLevel, notes: '' };
    await addCheckIn(entry);
    setCheckIns((c) => [...c, entry]);
    showToast('Checked in. Thank you.');
  };

  const saveLine = async () => {
    const text = line.trim();
    if (!text) return;
    await addJournalNote({ text, createdAt: stamp(), date: today, prompt: JOURNAL_PROMPT[phase] });
    setLine('');
    showToast('Saved to your journal');
  };

  // ── Guided step player ─────────────────────────────
  if (playing && next) {
    return (
      <div className="bd" style={{ paddingTop: 16, minHeight: '100%' }}>
        <div className="bd-between">
          <button className="bd-icon-btn" onClick={() => setPlaying(false)} aria-label="Close routine" style={{ width: 44, height: 44, cursor: 'pointer' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 20 }} aria-hidden="true">close</span>
          </button>
          <span className="bd-lab">{ROUTINE_NAME[phase]} · {stepIndex + 1} of {tasks.length}</span>
          <span style={{ width: 44 }} />
        </div>
        <div className="bd-segs" aria-hidden="true">
          {tasks.map((t, i) => <span key={t.id} className={i <= stepIndex ? 'on' : ''} />)}
        </div>
        <div className="bd-head" style={{ marginTop: 8 }}>
          <h1 className="bd-h1">{next.title}</h1>
          <p className="bd-sm bd-mut">{next.frequency}</p>
        </div>
        <div>
          <details className="bd-details" open>
            <summary>What to do</summary>
            <p className="bd-sm bd-mut" style={{ marginTop: 8 }}>{next.whatToDo}</p>
          </details>
          <details className="bd-details">
            <summary>Why it helps</summary>
            <p className="bd-sm bd-mut" style={{ marginTop: 8 }}>{next.whyWeDoIt}</p>
          </details>
        </div>
        {next.toolLink && <Link to={next.toolLink} className="bd-btn bd-btn-ghost">Open the guided tool</Link>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' }}>
          <button className="bd-btn" onClick={complete}>
            {nextTask(phase, [...done, next.id], skipped) ? `Done · next: ${nextTask(phase, [...done, next.id], skipped)!.title}` : 'Done · finish routine'}
          </button>
          <button className="bd-btn bd-btn-ghost" onClick={skip}>Skip for today</button>
        </div>
        <Toast message={toast.message} show={toast.show} />
      </div>
    );
  }

  // ── Today home ─────────────────────────────────────
  return (
    <>
      <BuddyHeader />
      <div className="bd">
        <div className="bd-head">
          <p className="bd-lab">{weekday} · {ROUTINE_NAME[phase].toLowerCase()}</p>
          <h1 className="bd-h1">{next ? greeting(phase) : `${ROUTINE_NAME[phase]} done.`} <span className="bd-mut">{next ? SUBLINE[phase] : 'How’s the day landing?'}</span></h1>
        </div>

        {next ? (
          <section className="bd-card bd-ink" aria-label="Up next">
            <div className="bd-between">
              <span className="bd-cap">{ROUTINE_NAME[phase]} · {doneInPhase} of {tasks.length}</span>
              <span className="bd-sm">~{minutesLeft} min left</span>
            </div>
            <div className="bd-bar" role="progressbar" aria-valuenow={doneInPhase} aria-valuemin={0} aria-valuemax={tasks.length} aria-label="Routine progress">
              <span style={{ width: `${(doneInPhase / tasks.length) * 100}%` }} />
            </div>
            <p className="bd-sm">Up next</p>
            <h2 className="bd-h2">{next.title}</h2>
            <p className="bd-sm">{next.frequency}</p>
            <button className="bd-btn bd-btn-light" onClick={() => { setPlaying(true); window.scrollTo({ top: 0 }); }}>
              {doneInPhase === 0 ? 'Start routine' : 'Continue'}
            </button>
          </section>
        ) : (
          <div className="bd-between" style={{ border: '1px solid var(--hairline)', borderRadius: 999, padding: '8px 18px', minHeight: 44 }}>
            <span className="bd-row bd-sm" style={{ gap: 8 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--accent-600)' }} aria-hidden="true">check</span>
              {ROUTINE_NAME[phase]} · {doneInPhase} of {tasks.length}
            </span>
            <span className="bd-sm" style={{ color: 'var(--accent-600)', fontWeight: 500 }}>{currentStreak}-day streak</span>
          </div>
        )}

        {next && (
          <ul className="bd-steps" aria-label={`${ROUTINE_NAME[phase]} steps`}>
            {tasks.map((t) => {
              const isDone = done.includes(t.id);
              return (
                <li key={t.id}>
                  <span className={`bd-dot${isDone ? ' on' : ''}`} aria-hidden="true" />
                  <span className={isDone ? 'bd-done' : skipped.includes(t.id) ? 'bd-mut' : ''} style={t.id === next.id ? { fontWeight: 500 } : undefined}>
                    {t.title}{skipped.includes(t.id) ? ' · skipped' : ''}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {needsCheckIn && (
          <section className="bd-card bd-tint" aria-label="Check in">
            <p className="bd-sm" style={{ fontWeight: 500, color: 'var(--accent-800)' }}>
              {lastCheckIn ? 'Quick check-in · it’s been a few hours' : phase === 'morning' ? 'How are you waking up?' : 'How are you, right now?'}
            </p>
            <div className="bd-pills">
              {QUICK_MOODS.map((m) => <button key={m} className="bd-pill" onClick={() => quickCheckIn(m)}>{m}</button>)}
              <Link to="/feel" className="bd-pill">More…</Link>
            </div>
          </section>
        )}

        <section className="bd-card" aria-label="Journal">
          <label htmlFor="today-line" style={{ fontSize: 16, fontWeight: 500 }}>One line for your journal.</label>
          <p className="bd-sm bd-mut" style={{ marginTop: -6 }}>{JOURNAL_PROMPT[phase]}</p>
          <div className="bd-row" style={{ gap: 8 }}>
            <input id="today-line" className="bd-field" value={line} placeholder="Type a line…" onChange={(e) => setLine(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') saveLine(); }} />
            <button className="bd-send" onClick={saveLine} disabled={!line.trim()} aria-label="Save to journal">
              <span className="material-symbols-outlined" style={{ fontSize: 20 }} aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </section>

        {phase === 'evening' && checkIns.length > 0 && (
          <section className="bd-card" aria-label="Today’s feelings">
            <div className="bd-between"><span style={{ fontSize: 16, fontWeight: 500 }}>Today’s weather</span><span className="bd-sm bd-mut">{checkIns.length} check-in{checkIns.length > 1 ? 's' : ''}</span></div>
            <div className="bd-arc" role="img" aria-label={`Anxiety through the day: ${checkIns.map((c) => c.anxietyLevel).join(', ')}`}>
              {checkIns.slice(-6).map((c) => {
                const max = Math.max(...checkIns.map((x) => x.anxietyLevel));
                return (
                  <div key={c.timestamp}>
                    <i className={c.anxietyLevel === max ? 'hi' : ''} style={{ height: `${c.anxietyLevel * 10}%` }} />
                    <span>{new Date(c.timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {!next && nextPhase && (
          <section className="bd-card" style={{ gap: 8 }} aria-label="Next routine">
            <span className="bd-lab">Next · {ROUTINE_NAME[nextPhase].toLowerCase()}</span>
            <h2 className="bd-h2">{TASKS_BY_PHASE[nextPhase].length} small steps. <span className="bd-mut">Nothing to do until then.</span></h2>
            <Link to={`/today?phase=${nextPhase}`} className="bd-link">Start it early ›</Link>
          </section>
        )}

        <Link to="/today/all" className="bd-link" style={{ alignSelf: 'center' }}>See the full day’s checklist</Link>
      </div>
      <Toast message={toast.message} show={toast.show} />
    </>
  );
}
