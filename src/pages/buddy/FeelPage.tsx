import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import BuddyHeader from '../../components/BuddyHeader';
import { MOODS } from '../../data/constants';
import { addCheckIn } from '../../data/db';
import { getTodayDateString } from '../../store/useAppStore';
import { suggestFor, type Suggestion } from '../../data/buddy';
import '../../buddy.css';

/** Feel: name it → how strong → the buddy hands you one tool to start with, plus a few for after. */
export default function FeelPage() {
  const [params] = useSearchParams();
  const urgent = params.get('now') === '1';
  const [mood, setMood] = useState<typeof MOODS[number] | null>(null);
  const [level, setLevel] = useState(5);
  const [note, setNote] = useState('');
  const [result, setResult] = useState<Suggestion | null>(null);
  const [saving, setSaving] = useState(false);

  const pick = (m: typeof MOODS[number]) => { setMood(m); setLevel(m.defaultAnxietyLevel); };

  const submit = async () => {
    if (!mood) return;
    setSaving(true);
    await addCheckIn({ timestamp: Date.now(), date: getTodayDateString(), mood: mood.label, moodIcon: mood.icon, anxietyLevel: level, notes: note.trim() });
    setSaving(false);
    setResult(suggestFor(mood.label, level));
    window.scrollTo({ top: 0 });
  };

  const reset = () => { setResult(null); setMood(null); setNote(''); setLevel(5); };

  if (result && mood) {
    return (
      <>
        <BuddyHeader />
        <div className="bd">
          <div className="bd-between">
            <button className="bd-link" onClick={reset} aria-label="Back to check-in">‹ Check in again</button>
            <span className="bd-tag">{mood.label} · {level} of 10</span>
          </div>
          <div className="bd-head">
            <p className="bd-lab">Your buddy suggests</p>
            <h1 className="bd-h1">{result.headline} <span className="bd-mut">{result.sub}</span></h1>
          </div>
          <section className="bd-card bd-ink" aria-label="Start here">
            <div className="bd-between"><span className="bd-cap">Start here</span><span className="bd-sm">{result.lead.meta}</span></div>
            <h2 className="bd-h2">{result.lead.title}</h2>
            <p className="bd-sm">{result.lead.blurb}</p>
            <Link to={result.lead.to} className="bd-btn bd-btn-light">Start</Link>
          </section>
          <nav className="bd-alts" aria-label="More that helps">
            <p className="bd-sm bd-mut" style={{ paddingBottom: 6 }}>Then, when you’re ready</p>
            {result.more.map((t) => (
              <Link key={t.to} to={t.to} className="bd-alt">
                <span className="bd-alt-b"><span className="bd-alt-t">{t.title}</span><span className="bd-sm bd-mut">{t.blurb}</span></span>
                <span className="bd-sm bd-mut">{t.meta}</span>
              </Link>
            ))}
          </nav>
          <div className="bd-between" style={{ borderTop: '1px solid var(--hairline)', paddingTop: 8 }}>
            <span className="bd-sm bd-mut">Saved to your journal.</span>
            <Link to="/library" className="bd-link">More tools ›</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <BuddyHeader />
      <div className="bd">
        <div className="bd-head">
          <p className="bd-lab">Check in</p>
          <h1 className="bd-h1">{urgent ? 'Let’s slow down.' : 'How are you, really?'} <span className="bd-mut">Name it. Then we’ll find what helps.</span></h1>
        </div>

        <div className="bd-moods" role="group" aria-label="Feeling">
          {MOODS.map((m) => (
            <button key={m.label} className="bd-mood" aria-pressed={mood?.label === m.label} onClick={() => pick(m)}>{m.label}</button>
          ))}
        </div>

        {mood && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="bd-between"><span id="lvl" style={{ fontSize: 16, fontWeight: 500 }}>How strong?</span><span className="bd-sm bd-mut">{level} of 10</span></div>
              <div className="bd-scale" role="group" aria-labelledby="lvl">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <button key={n} className={n <= level ? 'on' : ''} aria-pressed={n === level} aria-label={`${n} of 10`} onClick={() => setLevel(n)}>{n}</button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label htmlFor="feel-why" style={{ fontSize: 16, fontWeight: 500 }}>What’s behind it? <span className="bd-mut" style={{ fontWeight: 400 }}>Optional</span></label>
              <textarea id="feel-why" className="bd-field" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="One line is enough. It goes to your journal." />
            </div>
          </>
        )}

        <button className="bd-btn" onClick={submit} disabled={!mood || saving}>Show me what helps</button>
        <Link to="/sos" className="bd-link" style={{ alignSelf: 'center' }}>Need it right now? Open the SOS reset</Link>
      </div>
    </>
  );
}
