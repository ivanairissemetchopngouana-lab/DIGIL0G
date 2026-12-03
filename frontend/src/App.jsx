
import { useState } from 'react';

import Login from './pages/login.jsx';
import VerifyEmail from './pages/verify-email.jsx';

import AdminDashboard from './pages/admin/dashboard.jsx';
import SupervisorDashboard from './pages/supervisor/dashboard.jsx';
import DelegateDashboard from './pages/delegate/dashboard.jsx';
import LecturerDashboard from './pages/lecturer/dashboard.jsx';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [user, setUser] = useState(null);
  const [demoCode, setDemoCode] = useState('');

  function handleContinue(account) {
    setUser(account);

    // Already verified demonstration accounts
    if (account.verified === true) {
      setScreen('dashboard');
    } else {
      setScreen('verify');
    }
  }

  function handleVerified() {
    setScreen('dashboard');
  }

  function handleSignOut() {
    setUser(null);
    setDemoCode('');
    setScreen('login');
  }

  if (screen === 'login') {
    return (
      <Login onContinue={handleContinue} />
    );
  }

  if (screen === 'verify') {
    return (
      <VerifyEmail
        email={user.email}
        role={user.role}
        demoCode={demoCode}
        onVerified={handleVerified}
        onBack={() => setScreen('login')}
      />
    );
  }

  if (screen === 'dashboard' && user) {
    switch (user.role) {

      case 'Administration':
        return (
          <AdminDashboard
            user={user}
            onSignOut={handleSignOut}
          />
        );

      case 'Supervisor':
        return (
          <SupervisorDashboard
            user={user}
            onSignOut={handleSignOut}
          />
        );

      case 'Delegate':
        return (
          <DelegateDashboard
            user={user}
            onSignOut={handleSignOut}
          />
        );

      case 'Lecturer':
        return (
          <LecturerDashboard
            user={user}
            onSignOut={handleSignOut}
          />
        );

      default:
        return <Login onContinue={handleContinue} />;
    }
  }

  return <Login onContinue={handleContinue} />;
}
