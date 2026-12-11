
import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const navigation = [
  { id: 'overview', label: 'Overview', icon: '⌂' },
  { id: 'timetable', label: 'My Timetable', icon: '▦' },
  { id: 'courses', label: 'My Courses', icon: '▤' },
  { id: 'followup', label: 'Course Follow-up', icon: '✓' },
  { id: 'lecturers', label: 'Lecturer History', icon: '♧' },
  { id: 'history', label: 'Academic History', icon: '◷' },
  { id: 'reports', label: 'Reports', icon: '▥' }
];

const assignedCourses = [
  {
    code: 'SWE101',
    name: 'Introduction to Programming',
    lecturer: 'Sample Lecturer',
    progress: 65,
    status: 'In progress'
  },
  {
    code: 'SWE102',
    name: 'Computer Systems',
    lecturer: 'Sample Lecturer',
    progress: 40,
    status: 'In progress'
  },
  {
    code: 'SWE103',
    name: 'Mathematics for Computing',
    lecturer: 'Sample Lecturer',
    progress: 100,
    status: 'Completed'
  }
];

const assignedSchedule = [
  {
    day: 'Monday',
    time: '08:00 - 12:00',
    course: 'Introduction to Programming',
    lecturer: 'Sample Lecturer',
    room: 'Room 01'
  },
  {
    day: 'Tuesday',
    time: '13:00 - 17:00',
    course: 'Computer Systems',
    lecturer: 'Sample Lecturer',
    room: 'Room 02'
  },
  {
    day: 'Thursday',
    time: '08:00 - 12:00',
    course: 'Mathematics for Computing',
    lecturer: 'Sample Lecturer',
    room: 'Room 03'
  }
];

export default function SupervisorDashboard({ user, onSignOut }) {
  const [activePage, setActivePage] = useState('overview');

  const [followUps, setFollowUps] = useState([
    {
      id: 1,
      course: 'Introduction to Programming',
      date: '2026-12-02',
      progress: 'Loops and functions completed',
      observation: 'Practical exercises are still required.',
      nextAction: 'Continue with arrays.'
    }
  ]);

  const [newFollowUp, setNewFollowUp] = useState({
    course: '',
    progress: '',
    observation: '',
    nextAction: '',
    status: 'In progress'
  });

  const [historyPeriod, setHistoryPeriod] = useState('week');
  const [message, setMessage] = useState('');

  function updateFollowUp(event) {
    setNewFollowUp({
      ...newFollowUp,
      [event.target.name]: event.target.value
    });
  }

  function saveFollowUp(event) {
    event.preventDefault();

     setFollowUps([
      {
        id: Date.now(),
        ...newFollowUp,
        date: new Date().toISOString().slice(0, 10),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        author: user.email
      },
      ...followUps
    ]);

    setNewFollowUp({
      course: '',
      progress: '',
      observation: '',
      nextAction: '',
      status: 'In progress'
    });

    setMessage('Course follow-up saved in the local demonstration.');
  }

  const selectedSchedule = assignedSchedule.filter(
  item => item.course === newFollowUp.course
 );
  
  return (
    <DashboardLayout
      user={user}
      role="Supervisor"
      navItems={navigation}
      activePage={activePage}
      setActivePage={setActivePage}
      onSignOut={onSignOut}
    >
      {message && (
        <div className="notice-message">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {activePage === 'overview' && (
        <>
          <div className="page-heading">
            <h2>Supervisor Overview</h2>
            <p>
              Monitor academic progress, teaching schedules and
              course activities within your assigned scope.
            </p>
          </div>

          <div className="scope-banner">
            <div>
              <span>YOUR ASSIGNED SCOPE</span>
              <h3>Year 1 — Software Engineering</h3>
              <p>Only academic records assigned to your supervision.</p>
            </div>
            <div className="scope-symbol">✓</div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span>Assigned Courses</span>
              <h3>{assignedCourses.length}</h3>
              <small>Within your scope</small>
            </div>

            <div className="stat-card">
              <span>Completed Courses</span>
              <h3>
                {assignedCourses.filter(
                  item => item.status === 'Completed'
                ).length}
              </h3>
              <small>Course completion status</small>
            </div>

            <div className="stat-card">
              <span>Timetable Entries</span>
              <h3>{assignedSchedule.length}</h3>
              <small>Assigned sessions</small>
            </div>

            <div className="stat-card">
              <span>Follow-ups Recorded</span>
              <h3>{followUps.length}</h3>
              <small>Saved progress updates</small>
            </div>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Course progress</h3>
              <button
                className="secondary-button"
                onClick={() => setActivePage('courses')}
              >
                View courses
              </button>
            </div>

            {assignedCourses.map(course => (
              <div className="course-progress-item" key={course.code}>
                <div className="progress-information">
                  <div>
                    <strong>{course.name}</strong>
                    <p>{course.code} · {course.lecturer}</p>
                  </div>
                  <span>{course.progress}%</span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Recent course follow-ups</h3>
              <button
                className="secondary-button"
                onClick={() => setActivePage('followup')}
              >
                Open follow-up
              </button>
            </div>

            {followUps.slice(0, 3).map(item => (
              <div className="followup-item" key={item.id}>
                <strong>{item.course}</strong>
                <span>{item.date}</span>
                <p>{item.progress}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {activePage === 'timetable' && (
        <>
          <div className="page-heading">
            <h2>My Timetable</h2>
            <p>
              View the teaching schedule for your assigned
              level and courses.
            </p>
          </div>

          <div className="scope-banner compact-scope">
            <div>
              <span>ASSIGNED LEVEL</span>
              <h3>Year 1 — Software Engineering</h3>
            </div>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Scheduled academic sessions</h3>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Time</th>
                    <th>Course</th>
                    <th>Lecturer</th>
                    <th>Room</th>
                  </tr>
                </thead>
                <tbody>
                  {assignedSchedule.map((item, index) => (
                    <tr key={index}>
                      <td>{item.day}</td>
                      <td>{item.time}</td>
                      <td>{item.course}</td>
                      <td>{item.lecturer}</td>
                      <td>{item.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activePage === 'courses' && (
        <>
          <div className="page-heading">
            <h2>My Assigned Courses</h2>
            <p>
              Review course information, lecturers and
              syllabus progress.
            </p>
          </div>

          <div className="course-grid">
            {assignedCourses.map(course => (
              <div className="content-card course-card" key={course.code}>
                <span className="course-code">{course.code}</span>
                <h3>{course.name}</h3>
                <p>Lecturer: {course.lecturer}</p>

                <div className="progress-information">
                  <span>Course progress</span>
                  <strong>{course.progress}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>

                <div className="course-card-bottom">
                  <span className="status-pill">{course.status}</span>
                  <button
                    className="secondary-button"
                    onClick={() => {
                      setNewFollowUp({
                        ...newFollowUp,
                        course: course.name
                      });
                      setActivePage('followup');
                    }}
                  >
                    Follow up
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activePage === 'followup' && (
        <>
          <div className="page-heading">
            <h2>Course Follow-up</h2>
            <p>
              Record progress, observations and next actions
              for courses under your supervision.
            </p>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Record a course update</h3>
            </div>

            {newFollowUp.course && (
              <div className="schedule-preview">
                <strong>Schedule for this course</strong>
                {selectedSchedule.length === 0 ? (
                  <p>No sessions scheduled.</p>
                ) : (
                  selectedSchedule.map((item, index) => (
                    <p key={index}>
                      {item.day} · {item.time} · {item.room} · {item.lecturer}
                    </p>
                  ))
                )}
              </div>
            )}

            <form onSubmit={saveFollowUp}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Assigned course</label>
                  <select
                    name="course"
                    value={newFollowUp.course}
                    onChange={updateFollowUp}
                    required
                  >
                    <option value="">Select a course</option>
                    {assignedCourses.map(course => (
                      <option key={course.code} value={course.name}>
                        {course.code} - {course.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Progress / Topics covered</label>
                  <input
                    name="progress"
                    value={newFollowUp.progress}
                    onChange={updateFollowUp}
                    placeholder="What has been covered?"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Observation</label>
                  <textarea
                    name="observation"
                    value={newFollowUp.observation}
                    onChange={updateFollowUp}
                    placeholder="Describe observations or difficulties"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Next action</label>
                  <textarea
                    name="nextAction"
                    value={newFollowUp.nextAction}
                    onChange={updateFollowUp}
                    placeholder="What should happen next?"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Completion status</label>
                  <select
                    name="status"
                    value={newFollowUp.status}
                    onChange={updateFollowUp}
                  >
                    <option>Not started</option>
                    <option>In progress</option>
                    <option>Completed</option>
                  </select>
                </div>

              </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  Save course follow-up
                </button>
              </div>
            </form>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Follow-up history</h3>
            </div>

            {followUps.length === 0 ? (
              <div className="empty-state">
                No course follow-ups have been recorded.
              </div>
            ) : (
              followUps.map(item => (
                <div className="followup-record" key={item.id}>
                  <div className="followup-record-heading">
                    <strong>{item.course}</strong>
                    <span>{item.date} {item.time}</span>
                  </div>
                  <p><b>Progress:</b> {item.progress}</p>
                  <p><b>Observation:</b> {item.observation}</p>
                  <p><b>Next action:</b> {item.nextAction}</p>
                  <p><b>Status:</b> {item.status || 'In progress'}</p>
                  <p><b>Recorded by:</b> {item.author || 'Not recorded'}</p>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {activePage === 'lecturers' && (
        <>
          <div className="page-heading">
            <h2>Lecturer History</h2>
            <p>
              Consult teaching activities associated with
              your assigned courses.
            </p>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Assigned lecturer records</h3>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Lecturer</th>
                    <th>Course</th>
                    <th>Scheduled day</th>
                    <th>Teaching record</th>
                  </tr>
                </thead>
                <tbody>
                  {assignedSchedule.map((item, index) => (
                    <tr key={index}>
                      <td>{item.lecturer}</td>
                      <td>{item.course}</td>
                      <td>{item.day}</td>
                      <td>
                        <span className="status-pill">
                          Schedule available
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activePage === 'history' && (
        <>
          <div className="page-heading">
            <h2>Academic History</h2>
            <p>
              Review academic activities over a selected
              reporting period.
            </p>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>History period</h3>
            </div>

            <div className="filter-row">
              <select
                value={historyPeriod}
                onChange={event => setHistoryPeriod(event.target.value)}
              >
                <option value="day">Daily history</option>
                <option value="week">Weekly history</option>
                <option value="month">Monthly history</option>
                <option value="trimester">Trimester history</option>
              </select>

              <input type="date" aria-label="Select date" />
            </div>

            <div className="history-period-label">
              Selected view: {historyPeriod}
            </div>

            <div className="empty-state">
              Academic history records will appear here
              when the backend is connected.
            </div>
          </div>
        </>
      )}

      {activePage === 'reports' && (
        <>
          <div className="page-heading">
            <h2>Academic Reports</h2>
            <p>
              Review basic summaries for your assigned
              academic scope.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span>Assigned Courses</span>
              <h3>{assignedCourses.length}</h3>
            </div>

            <div className="stat-card">
              <span>Completed Courses</span>
              <h3>
                {assignedCourses.filter(
                  item => item.status === 'Completed'
                ).length}
              </h3>
            </div>

            <div className="stat-card">
              <span>Follow-up Records</span>
              <h3>{followUps.length}</h3>
            </div>

            <div className="stat-card">
              <span>Scheduled Sessions</span>
              <h3>{assignedSchedule.length}</h3>
            </div>
          </div>

          <div className="content-card">
            <div className="empty-state">
              Report generation and export will be connected
              after the academic records API is implemented.
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
