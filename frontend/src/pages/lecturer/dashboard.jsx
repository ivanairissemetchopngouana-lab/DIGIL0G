export default function LecturerDashboard({ user, onSignOut }) {
  return (
    <div style={{ padding: "30px" }}>
      <h1>DIGILOG Lecturer Dashboard</h1>

      <p>Welcome, {user.email}</p>

      <h2>Teaching Overview</h2>

      <h3>Assigned Courses</h3>
      <p>View your assigned courses.</p>

      <h3>Academic Timetable</h3>
      <p>Consult your teaching schedules.</p>

      <h3>Teaching Activity</h3>
      <p>Submit records of your teaching activities.</p>

      <h3>Academic History</h3>
      <p>Consult your previous teaching records.</p>

      <button onClick={onSignOut}>Sign Out</button>
    </div>
  );
}
