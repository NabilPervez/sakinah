import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useRise } from './faith/FaithUI';
import '../buddy.css';

/**
 * Morning creed (Nabil, 2026-12-10): his own words from a therapy exercise
 * ("Who am I / what is my story"), shown full-screen on the first open of each local day.
 * Line 4 echoes the hadith qudsi "I am as My servant thinks of Me" (Sahih al-Bukhari 7405, Sahih Muslim 2675).
 */
const LINES = [
  "I'm Nabil. Allah chose me for this era and gave me real gifts.",
  'I work hard today out of gratitude, not fear.',
  "My past doesn't define me, and my future is in His hands.",
  'My Lord is merciful, and He is as I think of Him.',
  "Today I'll be an excellent husband, father, and servant, and build something that benefits others.",
];

const KEY = 'sakinah:creed-seen';
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const seenToday = () => { try { return localStorage.getItem(KEY) === todayKey(); } catch { return false; } };

export default function MorningCreed() {
  const onboarded = useAppStore((s) => s.onboarded);
  const [open, setOpen] = useState(() => !seenToday());
  const ref = useRise<HTMLDivElement>([open]);

  if (!onboarded || !open) return null;

  const close = () => {
    try { localStorage.setItem(KEY, todayKey()); } catch { /* storage unavailable */ }
    setOpen(false);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Morning creed" className="creed-overlay">
      <div ref={ref} className="creed-card">
        <p data-rise className="creed-eyebrow">Good morning</p>
        {LINES.map((l) => <p key={l} data-rise className="creed-line">{l}</p>)}
        <p data-rise className="creed-source">Line 4 echoes the hadith qudsi: Bukhari 7405, Muslim 2675.</p>
        <button data-rise className="creed-btn" onClick={close}>Bismillah, let's begin</button>
      </div>
    </div>
  );
}
