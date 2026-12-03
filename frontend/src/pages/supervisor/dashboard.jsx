export default function SupervisorDashboard({ user, onSignOut }) {
  return (
    <div style={{ padding: "30px" }}>
      <h1>DIGILOG Supervisor Dashboard</h1>

      <p>Welcome, {user.email}</p>

      <h2>Overview</h2>

      <h3>Assigned Courses</h3>
      <p>View the courses assigned to you.</p>

      <h3>Academic Timetable</h3>
      <p>Consult your teaching and supervision schedules.</p>

      <h3>Course Follow-up</h3>
      <p>Monitor course progress and record observations.</p>

      <h3>Lecturer History</h3>
      <p>Consult academic activity records.</p>

      <h3>Reports</h3>
      <p>Review academic progress and follow-up reports.</p>

      <button onClick={onSignOut}>Sign Out</button>
    </div>
  );
}
