export default function DelegateDashboard({ user, onSignOut }) {
  return (
    <div style={{ padding: "30px" }}>
      <h1>DIGILOG Delegate Dashboard</h1>

      <p>Welcome, {user.email}</p>

      <h2>Class Overview</h2>

      <h3>Class Information</h3>
      <p>Consult information about your assigned class.</p>

      <h3>Academic Timetable</h3>
      <p>View your class schedules.</p>

      <h3>Class Updates</h3>
      <p>Submit academic updates to the administration.</p>

      <button onClick={onSignOut}>Sign Out</button>
    </div>
  );
}
