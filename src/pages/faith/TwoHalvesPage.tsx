import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../../components/TopBar';
import { Arabic, SourceLine, useRise } from '../../components/faith/FaithUI';
import { getNightAudits, saveNightAudit, type NightAudit } from '../../data/db';
import { getTodayDateString } from '../../store/useAppStore';
import '../../present.css';
import '../../faith.css';

/** Two-halves nightly audit — v3.3 FR3. Record sabr and shukr, never failures. */
export default function TwoHalvesPage() {
  const today = getTodayDateString();
  const [sabr, setSabr] = useState('');
  const [shukr, setShukr] = useState('');
  const [list, setList] = useState<NightAudit[]>([]);
  const [saved, setSaved] = useState(false);
  const ref = useRise<HTMLDivElement>();
  const load = () => getNightAudits().then((l) => {
    setList(l);
    const t = l.find((a) => a.date === today);
    if (t) { setSabr(t.sabr); setShukr(t.shukr); }
  });
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const save = async () => { await saveNightAudit({ date: today, sabr: sabr.trim(), shukr: shukr.trim() }); setSaved(true); load(); };

  return (
    <>
      <TopBar title="Two halves" icon="contrast" />
      <div className="pr-page" ref={ref}>
        <Link to="/library" className="back-link"><span className="material-symbols-outlined">arrow_back</span>Library</Link>
        <header className="pr-hero" data-rise>
          <h1 className="pr-h1">Don’t tally failures. <span>Record two halves.</span></h1>
          <Arabic>إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ</Arabic>
          <p className="pr-lede">“If prosperity reaches him, he shows gratitude… and if adversity befalls him, he shows patience, and that is good for him.”</p>
          <SourceLine>Sahih Muslim 2999</SourceLine>
        </header>
        <section className="card prompt-card" data-rise>
          <label className="flow-k" htmlFor="sabr">Sabr — one difficult moment where you endured with patience</label>
          <textarea id="sabr" className="qp-input" rows={2} value={sabr} onChange={(e) => { setSabr(e.target.value); setSaved(false); }} />
          <label className="flow-k" htmlFor="shukr" style={{ marginTop: 14 }}>Shukr — one blessing you thanked Allah for</label>
          <textarea id="shukr" className="qp-input" rows={2} value={shukr} onChange={(e) => { setShukr(e.target.value); setSaved(false); }} />
          <button className="qp-btn qp-btn-primary" onClick={save} disabled={!sabr.trim() && !shukr.trim()}>{saved ? 'Saved' : 'Save tonight'}</button>
        </section>
        {list.length > 0 && (
          <section className="reflect-group" data-rise>
            <h2 className="reflect-group-label">Recent nights</h2>
            <div className="pr-spine">
              {list.map((a) => (
                <div key={a.id} className="pr-row"><div className="pr-row-head" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                  <span className="pr-row-meta">{a.date}</span>
                  {a.sabr && <span className="pr-hint" style={{ overflowWrap: 'anywhere' }}><b>Sabr:</b> {a.sabr}</span>}
                  {a.shukr && <span className="pr-hint" style={{ overflowWrap: 'anywhere' }}><b>Shukr:</b> {a.shukr}</span>}
                </div></div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
