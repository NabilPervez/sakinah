import { Link } from 'react-router-dom';
import TopBar from '../../components/TopBar';
import { Arabic, SourceLine, useRise } from '../../components/faith/FaithUI';
import { FOUNDATIONS, RE_ANCHOR } from '../../data/faith/mercyPath';
import '../../present.css';
import '../../faith.css';

/** Return to mercy — v3.3 FR4. The diagnosis and the beliefs that answer it. */
export default function FoundationsPage() {
  const ref = useRise<HTMLDivElement>();
  return (
    <>
      <TopBar title="Return to mercy" icon="favorite" />
      <div className="pr-page" ref={ref}>
        <Link to="/library" className="back-link"><span className="material-symbols-outlined">arrow_back</span>Library</Link>
        <header className="pr-hero" data-rise>
          <h1 className="pr-h1">Why the mind slips into despair. <span>And what answers it.</span></h1>
          <p className="pr-lede">The core issue is theological perfectionism leading to emotional misinterpretation: confusing human reactions with spiritual betrayal, and treating deeds as a purchase contract rather than a relationship of mercy. Islam does not demand an emotional flatline; it asks for striving (Mujāhadah), sincerity (Ikhlāṣ), and returning (Tawbah).</p>
        </header>
        {FOUNDATIONS.map((f, i) => (
          <section key={f.title} className="card prompt-card" data-rise>
            <p className="flow-k">{String(i + 1).padStart(2, '0')}</p>
            <h2 className="pr-row-title" style={{ fontSize: 22 }}>{f.title}</h2>
            <p className="pr-hint">{f.body}</p>
            {f.evidence.arabic && <Arabic>{f.evidence.arabic}</Arabic>}
            <p className="pr-hint">“{f.evidence.text}”</p>
            <SourceLine>{f.evidence.source}</SourceLine>
          </section>
        ))}
        <section className="card prompt-card focus" data-rise>
          <p className="flow-k">Re-anchor</p>
          <p className="pr-lede">{RE_ANCHOR}</p>
          <Link className="qp-btn qp-btn-primary" to="/faith/thought-check">Check a thought</Link>
        </section>
      </div>
    </>
  );
}
