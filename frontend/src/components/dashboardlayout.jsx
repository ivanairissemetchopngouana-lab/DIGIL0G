
import { useState } from 'react';

import '../styles/dashboard.css';

export default function DashboardLayout({
  user,
  role,
  navItems,
  activePage,
  setActivePage,
  onSignOut,
  children
}) {
  return (
    <div className="dashboard-container">

      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">D</div>
          <div>
            <h2>DIGILOG</h2>
            <p>Academic Management</p>
          </div>
        </div>

        <div className="sidebar-role">
          <span className="role-dot"></span>
          {role} Workspace
        </div>

        <nav className="sidebar-navigation">
          <p className="navigation-heading">MAIN MENU</p>

          {navItems.map((item) => (
            <button
              key={item.id}
              className={`navigation-item ${
                activePage === item.id ? 'active' : ''
              }`}
              onClick={() => setActivePage(item.id)}
              type="button"
            >
              <span className="navigation-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {(user?.name || user?.email || 'U')
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="sidebar-user-details">
              <strong>{user?.name || 'DIGILOG User'}</strong>
              <span>{user?.email || 'No email available'}</span>
            </div>
          </div>

          <button
            className="signout-button"
            onClick={onSignOut}
            type="button"
          >
            <span>↪</span> Sign Out
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <p className="topbar-label">DIGILOG / {role}</p>
            <h1>{activePage === 'overview'
              ? 'Dashboard Overview'
              : navItems.find(item => item.id === activePage)?.label}
            </h1>
          </div>

          <div className="topbar-account">
            <div className="topbar-avatar">
              {(user?.name || user?.email || 'U')
                .charAt(0)
                .toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || 'Administrator'}</strong>
              <span>{role}</span>
            </div>
          </div>
        </header>

        <section className="dashboard-content">
          {children}
        </section>
      </main>

    </div>
  );
}
