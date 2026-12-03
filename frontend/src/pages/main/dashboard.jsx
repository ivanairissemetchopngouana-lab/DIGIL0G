
export default function AdminDashboard({ user, onSignOut }) {
  return (
    <div style={{ padding: '30px' }}>
      <h1>DIGILOG Administration</h1>

      <p>Welcome, {user.email}</p>

      <h2>Dashboard Overview</h2>

      <div>
        <h3>User Management</h3>
        <p>Register and manage system users.</p>
      </div>

      <div>
        <h3>Academic Structure</h3>
        <p>Manage levels, classes and courses.</p>
      </div>

      <div>
        <h3>Timetable Management</h3>
        <p>Create and manage academic schedules.</p>
      </div>

      <div>
        <h3>Reports and History</h3>
        <p>Consult academic records and reports.</p>
      </div>

      <button onClick={onSignOut}>Sign Out</button>
    </div>
  );
}
