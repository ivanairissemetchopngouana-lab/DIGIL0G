
import { useState } from 'react';
import '../styles/login.css';

export default function VerifyEmail({
  email,
  role,
  demoCode,
  onVerified,
  onBack
}) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  function handleVerification(event) {
    event.preventDefault();
    setError('');

    if (code.length !== 6) {
      setError('Enter the complete six-digit code.');
      return;
    }

    if (code !== demoCode) {
      setError('Incorrect verification code. Try again.');
      return;
    }

    onVerified();
  }

  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-brand">
          <div className="logo">D</div>
          <h1>DIGILOG</h1>
          <p>DIGITAL ACADEMIC LOGBOOK AND MANAGEMENT PLATFORM</p>
        </div>

        <div className="login-content">
          <h2>Verify Your Email</h2>

          <p className="login-description">
            A verification code is required to access your {role} account.
          </p>

          <div className="email-display">{email}</div>

          <form onSubmit={handleVerification}>
            <label htmlFor="otp">Enter your verification code</label>

            <input
              id="otp"
              type="text"
              inputMode="numeric"
              maxLength="6"
              placeholder="000000"
              value={code}
              onChange={event => {
                setCode(event.target.value.replace(/\D/g, '').slice(0, 6));
  
                setError('');
              }}
            />

            {error && (
              <div className="error-message">{error}</div>
            )}

            <button type="submit" className="continue-button">
              Verify and Continue →
            </button>
          </form>

          <div className="demo-code">
            <strong>Development OTP:</strong>
            <p>{demoCode}</p>
            <small>
              This code is displayed for testing.
              Real email delivery will be implemented through the backend.
            </small>
          </div>

          <button
            type="button"
            className="back-button"
            onClick={onBack}
          >
            ← Back to login
          </button>
        </div>
      </div>
    </div>
  );
}
