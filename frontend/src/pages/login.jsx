
import { useState } from 'react';
import '../styles/login.css';

// Internal demonstration accounts.
// These emails are NOT displayed on the login page.
const demoAccounts = [
  {
    email: 'admin@digilog.siu',
    role: 'Administration',
    status: 'active',
    verified: true
  },
  {
    email: 'supervisor@digilog.siu',
    role: 'Supervisor',
    status: 'active',
    verified: true
  }
];

export default function Login({ onContinue }) {
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function selectRole(role) {
    setSelectedRole(role);
    setEmail('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError('Please enter your email address.');
      return;
    }

    const account = demoAccounts.find(
      item =>
        item.email === cleanEmail &&
        item.role === selectedRole
    );

    if (!account) {
      setError('Invalid email address or unauthorized account.');
      return;
    }

    if (account.status !== 'active') {
      setError('Your account is inactive. Contact administration.');
      return;
    }

    onContinue({
      email: account.email,
      role: account.role,
      verified: account.verified
    });
  }

  return (
    <div className="login-page">

      <header className="login-header">
        <div className="brand">
          <div className="brand-logo">D</div>
          <div>
            <h1>DIGILOG</h1>
            <p>ACADEMIC MANAGEMENT PLATFORM</p>
          </div>
        </div>
      </header>

      <main className="login-main">

        {!selectedRole ? (
          <section className="access-section">

            <div className="welcome-text">
              <span className="gold-line"></span>
              <p className="eyebrow">WELCOME TO DIGILOG</p>
              <h2>Your academic workspace,<br />all in one place.</h2>
              <p className="welcome-description">
                Sign in to access your personalized academic
                management environment.
              </p>
            </div>

            <div className="access-cards">

              <button
                className="access-card"
                onClick={() => selectRole('Administration')}
              >
                <div className="access-icon">A</div>
                <h3>Administration</h3>
                <p>
                  Manage users, academic structures,
                  timetables and institutional records.
                </p>
                <span className="access-link">
                  Continue to login →
                </span>
              </button>

              <button
                className="access-card"
                onClick={() => selectRole('Supervisor')}
              >
                <div className="access-icon">S</div>
                <h3>Supervisor</h3>
                <p>
                  Monitor assigned courses, follow
                  academic progress and consult reports.
                </p>
                <span className="access-link">
                  Continue to login →
                </span>
              </button>

            </div>
          </section>
        ) : (

          <section className="form-section">

            <button
              className="back-link"
              onClick={() => selectRole('')}
            >
              ← Back to access selection
            </button>

            <div className="form-heading">
              <div className="form-icon">
                {selectedRole === 'Administration' ? 'A' : 'S'}
              </div>

              <p className="eyebrow">SECURE ACCESS</p>

              <h2>{selectedRole} Login</h2>

              <p>
                Enter your registered personal email address
                to access your workspace.
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>

              <label htmlFor="email">
                Personal email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={event => {
                  setEmail(event.target.value);
                  setError('');
                }}
                required
              />

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <button type="submit" className="login-submit">
                Access my workspace →
              </button>

            </form>

            <div className="form-security">
              <span>◆</span>
              Authorized personnel only
            </div>

          </section>
        )}

      </main>

      <footer className="login-footer">
        <p>© 2026 DIGILOG. All rights reserved.</p>
        <p>Digital Academic Logbook and Management Platform</p>
      </footer>

    </div>
  );
}
