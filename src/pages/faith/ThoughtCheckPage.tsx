import { useState } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../../components/TopBar';
import { Arabic, SourceLine, useRise } from '../../components/faith/FaithUI';
import { PRACTICES, THOUGHT_TRAPS } from '../../data/faith/mercyPath';
import '../../present.css';
import '../../faith.css';

/** Thought check — v3.3 FR2. Pick the thought, see the trap and the correction. Nothing saved. */
export default function ThoughtCheckPage() {
  const [id, setId] = useState<string | null>(null);
  const [tired, setTired] = useState(false);
  const ref = useRise<HTMLDivElement>([id]);
  const t = THOUGHT_TRAPS.find((x) => x.id === id);
  const pick = (v: string) => { setId(v); window.scrollTo(0, 0); };

  return (
    <>
      <TopBar title="Thought check" icon="psychology_alt" />
      <div className="pr-page" ref={ref}>
        <Link to={t ? '#' : '/faith'} onClick={(e) => { if (t) { e.preventDefault(); setId(null); } }} className="back-link">
          <span className="material-symbols-outlined">arrow_back</span>{t ? 'All thoughts' : 'Faith'}
        </Link>
        {!t && (
          <>
            <header className="pr-hero" data-rise>
              <h1 className="pr-h1">Which thought is it? <span>Name it, then answer it.</span></h1>
              <p className="pr-lede">Having human reactions — exhaustion, doubt, frustration — is not spiritual betrayal. Pick the thought that’s loudest right now.</p>
            </header>
            <section className="card prompt-card" data-rise>
              <label className="flow-k" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="checkbox" checked={tired} onChange={(e) => setTired(e.target.checked)} /> I slept badly or I’m running on empty
              </label>
              {tired && <p className="pr-hint" style={{ marginTop: 10 }}>Physical exhaustion directly impairs spiritual perception. Sleep loss → fight/flight → numbness or irritability → “my heart is black / Allah is angry.” Treat the next thought as a symptom of fatigue first.</p>}
            </section>
            <nav className="pr-spine" aria-label="Thoughts" data-rise>
              {THOUGHT_TRAPS.map((x) => (
                <button key={x.id} type="button" className="pr-row reflect-link" onClick={() => pick(x.id)} style={{ textAlign: 'left', width: '100%', background: 'none', border: 0, borderBottom: '1px solid var(--line, #e5e5e5)', cursor: 'pointer', font: 'inherit', color: 'inherit' }}>
                  <span className="pr-row-head" style={{ alignItems: 'flex-start' }}>
                    <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span className="pr-row-title">{x.thought}</span>
                      <span className="pr-hint">{x.trap}</span>
                    </span>
                    <span className="material-symbols-outlined pr-row-chev" aria-hidden="true">chevron_right</span>
                  </span>
                </button>
              ))}
            </nav>
            <section className="reflect-group" data-rise>
              <h2 className="reflect-group-label">In the moment</h2>
              {PRACTICES.map((p) => (
                <div key={p.title} className="card prompt-card">
                  <p className="flow-k">{p.title}</p>
                  <p className="pr-hint">{p.text}</p>
                  <SourceLine>{p.source}</SourceLine>
                </div>
              ))}
            </section>
          </>
        )}
        {t && (
          <>
            <header className="pr-hero" data-rise>
              <p className="flow-k">{t.trap}</p>
              <h1 className="pr-h1">{t.thought}</h1>
              <p className="pr-lede">{t.error}</p>
            </header>
            <section className="card prompt-card focus" data-rise>
              <p className="flow-k">The correction</p>
              <p className="pr-lede">{t.correction}</p>
              {t.evidence.arabic && <Arabic>{t.evidence.arabic}</Arabic>}
              <p className="pr-hint">“{t.evidence.text}”</p>
              <SourceLine>{t.evidence.source}</SourceLine>
            </section>
            <section className="card prompt-card" data-rise>
              <p className="flow-k">Say to yourself</p>
              <p className="pr-lede">{t.script}</p>
            </section>
            <div data-rise style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {t.tool && <Link className="qp-btn qp-btn-primary" to={t.tool.to}>{t.tool.label}</Link>}
              <Link className="qp-btn" to="/faith/duas">Du’as for distress</Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
