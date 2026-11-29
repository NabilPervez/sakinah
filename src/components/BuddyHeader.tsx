import { Link, useLocation } from 'react-router-dom';

/** Top of every main tab: brand, "Calm now" (one tap to the check-in), and the You menu (progress, reminders, settings). */
export default function BuddyHeader() {
  const { pathname } = useLocation();
  return (
    <header className="bd-top">
      <div className="bd-brand">
        <span className="material-symbols-outlined" style={{ fontSize: 22, color: 'var(--accent-600)' }} aria-hidden="true">brightness_3</span>
        Sakinah
      </div>
      <div className="bd-actions">
        {pathname !== '/feel' && (
          <Link to="/feel?now=1" className="bd-calm">
            <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">favorite</span>
            Calm now
          </Link>
        )}
        <Link to="/progress" className="bd-icon-btn" aria-label="You: progress, reminders and settings">
          <span className="material-symbols-outlined" style={{ fontSize: 20 }} aria-hidden="true">person</span>
        </Link>
      </div>
    </header>
  );
}
