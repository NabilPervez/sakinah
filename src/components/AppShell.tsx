import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavItem {
  to: string;
  icon: string;
  label: string;
}

// Guided redesign (2026-11-29): four tabs. Progress + settings live behind the You button.
const NAV_ITEMS: NavItem[] = [
  { to: '/today', icon: 'wb_sunny', label: 'Today' },
  { to: '/feel', icon: 'favorite', label: 'Feel' },
  { to: '/journal', icon: 'edit_note', label: 'Journal' },
  { to: '/library', icon: 'local_library', label: 'Library' },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <nav className="nav-drawer">
        <div className="nav-brand">
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>brightness_3</span>
          Sakinah
        </div>
        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
