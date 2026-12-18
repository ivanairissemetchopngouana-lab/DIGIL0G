
import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const navigation = [
  { id: 'overview', label: 'Overview', icon: '⌂' },
  { id: 'users', label: 'User Management', icon: '♙' },
  { id: 'structure', label: 'Academic Structure', icon: '▤' },
  { id: 'timetable', label: 'Timetable', icon: '▦' },
  { id: 'lecturers', label: 'Lecturer Records', icon: '♧' },
  { id: 'history', label: 'Reports & History', icon: '◷' },
  { id: 'settings', label: 'Settings', icon: '⚙' }
];

const initialUsers = [
  {
    id: 1,
    name: 'Sample Supervisor',
    email: 'supervisor@digilog.siu',
    role: 'Supervisor',
    assignment: 'Year 1',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Sample Lecturer',
    email: 'lecturer@digilog.siu',
    role: 'Lecturer',
    assignment: 'Software Engineering',
    status: 'Active'
  }
];

const initialLevels = [
  { id: 1, name: 'Year 1', academicYear: '2026-2027' },
  { id: 2, name: 'Year 2', academicYear: '2026-2027' },
  { id: 3, name: 'Year 3', academicYear: '2026-2027' },
  { id: 4, name: 'Year 4', academicYear: '2026-2027' }
];

const initialClasses = [
  { id: 1, name: 'Group A', levelId: 1 },
  { id: 2, name: 'Group B', levelId: 1 },
  { id: 3, name: 'Group A', levelId: 2 },
  { id: 4, name: 'Group B', levelId: 2 }
];

const initialCourses = [
  { id: 1, code: 'SWE101', name: 'Introduction to Software Engineering', levelId: 1, classId: 1 },
  { id: 2, code: 'SWE102', name: 'Programming Fundamentals', levelId: 1, classId: 1 },
  { id: 3, code: 'SWE103', name: 'Computer Systems', levelId: 1, classId: 2 }
];

const initialTimetable = [
  {
    id: 1,
    day: 'Monday',
    course: 'Programming Fundamentals',
    className: 'Year 1',
    lecturer: 'Sample Lecturer',
    time: '08:00 - 12:00',
  }
];

const levels = ['Year 1', 'Year 2', 'Year 3'];

const timeSlots = ['08:00 - 12:00', '13:00 - 17:00'];

function toMinutes(t) {
  const [h, m] = t.trim().split(':');
  return Number(h) * 60 + Number(m);
}

function overlaps(a, b) {
  const [s1, e1] = a.split('-').map(toMinutes);
  const [s2, e2] = b.split('-').map(toMinutes);
  return s1 < e2 && s2 < e1;
}

export default function AdminDashboard({ user, onSignOut }) {
  const [activePage, setActivePage] = useState('overview');
  const [users, setUsers] = useState(initialUsers);
  const [levels, setLevels] = useState(initialLevels);
  const [classes, setClasses] = useState(initialClasses);
  const [courses, setCourses] = useState(initialCourses);
  const [timetable, setTimetable] = useState(initialTimetable);
  const [message, setMessage] = useState('');
  const [customTime, setCustomTime] = useState(false);

  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    role: 'Supervisor',
    assignment: ''
  });

  const [courseForm, setCourseForm] = useState({
    code: '',
    name: '',
    levelId: 1,
    classId: 1
  });

  const [levelForm, setLevelForm] = useState({
    name: '',
    academicYear: '2026-2027'
  });

  const [classForm, setClassForm] = useState({
    name: '',
    levelId: 1
  });

  const [scheduleForm, setScheduleForm] = useState({
    day: 'Monday',
    course: '',
    className: 'Year 1',
    lecturer: '',
    time: '',
  });

  function updateUserForm(event) {
  const { name, value } = event.target;
  setUserForm({
    ...userForm,
    [name]: value,
    ...(name === 'role' ? { assignment: '' } : {})
  });
}

  function updateLevelForm(event) {
    setLevelForm({
      ...levelForm,
      [event.target.name]: event.target.value
    });
  }

  function updateClassForm(event) {
    setClassForm({
      ...classForm,
      [event.target.name]: event.target.name === 'levelId' ? parseInt(event.target.value, 10) : event.target.value
    });
  }

  function updateCourseForm(event) {
    setCourseForm({
      ...courseForm,
      [event.target.name]: event.target.value === '' ? (event.target.name === 'levelId' ? 1 : event.target.name === 'classId' ? 1 : '') : parseInt(event.target.value, 10)
    });
  }

  function updateScheduleForm(event) {
    setScheduleForm({
      ...scheduleForm,
      [event.target.name]: event.target.value
    });
  }

  function addUser(event) {
    event.preventDefault();

    if (!userForm.name.trim() || !userForm.email.trim() || !userForm.assignment.trim()) {
      setMessage('Please complete all user registration fields.');
      return;
    }

    const emailExists = users.some(
      item => item.email.toLowerCase() === userForm.email.toLowerCase()
    );

    if (emailExists) {
      setMessage('This email address is already registered.');
      return;
    }

    setUsers([
      ...users,
      {
        id: Date.now(),
        ...userForm,
        status: 'Active'
      }
    ]);

    setUserForm({
      name: '',
      email: '',
      role: 'Supervisor',
      assignment: ''
    });

    setMessage('User added to this demonstration dashboard.');
  }

  function addLevel(event) {
    event.preventDefault();

    if (!levelForm.name.trim()) {
      setMessage('Please enter a level name.');
      return;
    }

    const levelExists = levels.some(item => item.name.toLowerCase() === levelForm.name.toLowerCase());

    if (levelExists) {
      setMessage('This academic level already exists.');
      return;
    }

    const newLevel = {
      id: Date.now(),
      ...levelForm
    };

    setLevels([...levels, newLevel]);
    setLevelForm({
      name: '',
      academicYear: '2026-2027'
    });

    setMessage('Academic level added successfully.');
  }

  function addClass(event) {
    event.preventDefault();

    if (!classForm.name.trim()) {
      setMessage('Please enter a class name.');
      return;
    }

    const classExists = classes.some(
      item => item.name.toLowerCase() === classForm.name.toLowerCase() && item.levelId === classForm.levelId
    );

    if (classExists) {
      setMessage('A class with this name already exists for this level.');
      return;
    }

    const newClass = {
      id: Date.now(),
      ...classForm
    };

    setClasses([...classes, newClass]);
    setClassForm({
      name: '',
      levelId: levels[0]?.id || 1
    });

    setMessage('Class added successfully.');
  }

  function updateLevel(event) {
    event.preventDefault();

    if (!levelForm.name.trim()) {
      setMessage('Please enter a level name.');
      return;
    }

    const levelExists = levels.some(
      item => item.id !== levelForm.id && item.name.toLowerCase() === levelForm.name.toLowerCase()
    );

    if (levelExists) {
      setMessage('This academic level name already exists.');
      return;
    }

    setLevels(levels.map(level =>
      level.id === levelForm.id ? { ...level, ...levelForm } : level
    ));

    setLevelForm({
      name: '',
      academicYear: '2026-2027'
    });

    setMessage('Academic level updated successfully.');
  }

  function updateClass(event) {
    event.preventDefault();

    if (!classForm.name.trim()) {
      setMessage('Please enter a class name.');
      return;
    }

    const classExists = classes.some(
      item => item.id !== classForm.id && item.name.toLowerCase() === classForm.name.toLowerCase() && item.levelId === classForm.levelId
    );

    if (classExists) {
      setMessage('A class with this name already exists for this level.');
      return;
    }

    setClasses(classes.map(cls =>
      cls.id === classForm.id ? { ...cls, ...classForm } : cls
    ));

    setClassForm({
      name: '',
      levelId: 1
    });

    setMessage('Class updated successfully.');
  }

  function updateCourse(event) {
    event.preventDefault();

    if (!courseForm.code.trim() || !courseForm.name.trim()) {
      setMessage('Please enter the course code and course name.');
      return;
    }

    const codeExists = courses.some(
      item => item.id !== courseForm.id && item.code.toLowerCase() === courseForm.code.toLowerCase()
    );

    if (codeExists) {
      setMessage('This course code already exists.');
      return;
    }

    setCourses(courses.map(course =>
      course.id === courseForm.id ? { ...course, ...courseForm } : course
    ));

    setCourseForm({
      code: '',
      name: '',
      levelId: 1,
      classId: 1
    });

    setMessage('Course updated successfully.');
  }

  function toggleUserStatus(id) {
    setUsers(users.map(item =>
      item.id === id
        ? {
            ...item,
            status: item.status === 'Active' ? 'Inactive' : 'Active'
          }
        : item
    ));

    setMessage('User status updated in this demonstration.');
  }

  function addCourse(event) {
    event.preventDefault();

    if (!courseForm.code.trim() || !courseForm.name.trim()) {
      setMessage('Please enter the course code and course name.');
      return;
    }

    const codeExists = courses.some(
      item => item.code.toLowerCase() === courseForm.code.toLowerCase()
    );

    if (codeExists) {
      setMessage('This course code already exists.');
      return;
    }

    setCourses([
      ...courses,
      {
        id: Date.now(),
        ...courseForm
      }
    ]);

    setCourseForm({
      code: '',
      name: '',
      levelId: 1,
      classId: 1
    });

    setMessage('Course added to this demonstration dashboard.');
  }

  function addSchedule(event) {
    event.preventDefault();

    if (!scheduleForm.course || !scheduleForm.lecturer || !scheduleForm.time) {
      setMessage('Please complete the course, lecturer and time fields.');
      return;
    }

    const conflict = timetable.some(item =>
      item.day === scheduleForm.day &&
      overlaps(item.time, scheduleForm.time) &&
      (item.lecturer === scheduleForm.lecturer ||
        item.className === scheduleForm.className)
    );

    if (conflict) {
      setMessage('Conflict: the lecturer or class is already booked at that time.');
      return;
    }

    setTimetable([
      ...timetable,
      {
        id: Date.now(),
        ...scheduleForm
      }
    ]);

    setScheduleForm({
      day: 'Monday',
      course: '',
      className: 'Year 1',
      lecturer: '',
      time: '',
    });

    setCustomTime(false);

    setMessage('Timetable entry added to this demonstration dashboard.');
  }

  function removeSchedule(id) {
    setTimetable(timetable.filter(item => item.id !== id));
    setMessage('Timetable entry removed from this demonstration.');
  }

  function showMessage(text) {
    setMessage(text);
  }

  return (
    <DashboardLayout
      user={user}
      role="Administration"
      navItems={navigation}
      activePage={activePage}
      setActivePage={(page) => {
        setActivePage(page);
        setMessage('');
      }}
      onSignOut={onSignOut}
    >
      {message && (
        <div className="notice-message">
          {message}
        </div>
      )}

      {/* OVERVIEW */}
      {activePage === 'overview' && (
        <>
          <div className="page-intro">
            <h2>Welcome to DIGILOG Administration</h2>
            <p>
              Manage users, academic activities, timetables and institutional
              records from one central workspace.
            </p>
          </div>

          <div className="dashboard-grid">
            <div className="stat-card">
              <p>Registered Users</p>
              <h3>{users.length}</h3>
              <small>Accounts in this demonstration</small>
            </div>

            <div className="stat-card">
              <p>Active Users</p>
              <h3>{users.filter(item => item.status === 'Active').length}</h3>
              <small>Currently marked active</small>
            </div>

            <div className="stat-card">
              <p>Courses</p>
              <h3>{courses.length}</h3>
              <small>Academic courses listed</small>
            </div>

            <div className="stat-card">
              <p>Timetable Entries</p>
              <h3>{timetable.length}</h3>
              <small>Schedules created</small>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Administration Workspace</h3>
                <p>Choose a section to manage your academic platform.</p>
              </div>
            </div>

            <div className="course-grid">
              {navigation.slice(1).map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="course-card"
                  onClick={() => setActivePage(item.id)}
                  style={{ textAlign: 'left', cursor: 'pointer' }}
                >
                  <span className="course-code">{item.icon} DIGILOG</span>
                  <h3>{item.label}</h3>
                  <p>Open this management section</p>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* USER MANAGEMENT */}
      {activePage === 'users' && (
        <>
          <div className="page-intro">
            <h2>User Management</h2>
            <p>
              Register system users and assign their roles and academic
              responsibilities.
            </p>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Register a New User</h3>
                <p>Enter the user's information and academic assignment.</p>
              </div>
            </div>

            <form onSubmit={addUser}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Full Name</label>
                  <input
                    name="name"
                    value={userForm.name}
                    onChange={updateUserForm}
                    placeholder="Enter full name"
                  />
                </div>

                <div className="form-field">
                  <label>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={userForm.email}
                    onChange={updateUserForm}
                    placeholder="user@digilog.siu"
                  />
                </div>

                <div className="form-field">
                  <label>System Role</label>
                  <select
                    name="role"
                    value={userForm.role}
                    onChange={updateUserForm}
                  >
                    <option>Supervisor</option>
                    <option>Delegate</option>
                    <option>Lecturer</option>
                    <option>Administration Staff</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>
                    {userForm.role === 'Lecturer'
                      ? 'Assigned Course'
                      : userForm.role === 'Delegate'
                      ? 'Assigned Class'
                      : 'Assigned Level'}
                  </label>
                  <select
                    name="assignment"
                    value={userForm.assignment}
                    onChange={updateUserForm}
                  >
                    <option value="">Select...</option>
                    {userForm.role === 'Lecturer'
                      ? courses.map(c => (
                          <option key={c.id} value={`${c.code} - ${c.name}`}>
                            {c.code} - {c.name}
                          </option>
                        ))
                      : levels.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  Register User
                </button>
              </div>
            </form>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Registered Users ({users.length})</h3>
            </div>

            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Assignment</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.role}</td>
                      <td>{item.assignment}</td>
                      <td>
                        <span className={`status-label ${
                          item.status === 'Inactive' ? 'inactive' : ''
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="table-action"
                          type="button"
                          onClick={() => toggleUserStatus(item.id)}
                        >
                          {item.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ACADEMIC STRUCTURE */}
      {activePage === 'structure' && (
        <>
          <div className="page-intro">
            <h2>Academic Structure</h2>
            <p>
              Organize the academic levels and courses managed by DIGILOG.
            </p>
          </div>

          {/* ADD ACADEMIC LEVEL */}
          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Add an Academic Level</h3>
                <p>Create a new academic level/year.</p>
              </div>
            </div>

            <form onSubmit={addLevel}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Level Name</label>
                  <input
                    name="name"
                    value={levelForm.name}
                    onChange={updateLevelForm}
                    placeholder="Example: Year 1"
                  />
                </div>

                <div className="form-field">
                  <label>Academic Year</label>
                  <input
                    name="academicYear"
                    value={levelForm.academicYear}
                    onChange={updateLevelForm}
                    placeholder="Example: 2026-2027"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  <span>{levelForm.id ? 'Update' : 'Add'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* EDIT LEVEL FORM */}
          {levels.some(level => level.id === levelForm.id) && (
            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Edit Academic Level</h3>
                  <p>Modify the selected academic level details.</p>
                </div>
              </div>

              <form onSubmit={updateLevel}>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Level Name</label>
                    <input
                      name="name"
                      value={levelForm.name}
                      onChange={updateLevelForm}
                      placeholder="Example: Year 1"
                    />
                  </div>

                  <div className="form-field">
                    <label>Academic Year</label>
                    <input
                      name="academicYear"
                      value={levelForm.academicYear}
                      onChange={updateLevelForm}
                      placeholder="Example: 2026-2027"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    Update Level
                  </button>
                </div>
              </form>
            </div>
        )}

        {/* MANAGE CLASSES */}
          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Manage Classes</h3>
                <p>Assign classes to academic levels.</p>
              </div>
            </div>

            <form onSubmit={addClass}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Class Name</label>
                  <input
                    name="name"
                    value={classForm.name}
                    onChange={updateClassForm}
                    placeholder="Example: Group A"
                  />
                </div>

                <div className="form-field">
                  <label>Academic Level</label>
                  <select
                    name="levelId"
                    value={classForm.levelId}
                    onChange={updateClassForm}
                  >
                    {levels.map(level => (
                      <option key={level.id} value={level.id}>
                        {level.name} ({level.academicYear})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  <span>{classForm.id ? 'Update' : 'Add'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* EDIT CLASS FORM */}
          {classes.some(cls => cls.id === classForm.id) && (
            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Edit Class</h3>
                  <p>Modify the selected class details.</p>
                </div>
              </div>

              <form onSubmit={updateClass}>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Class Name</label>
                    <input
                      name="name"
                      value={classForm.name}
                      onChange={updateClassForm}
                      placeholder="Example: Group A"
                    />
                  </div>

                  <div className="form-field">
                    <label>Academic Level</label>
                    <select
                      name="levelId"
                      value={classForm.levelId}
                      onChange={updateClassForm}
                    >
                      {levels.map(level => (
                        <option key={level.id} value={level.id}>
                          {level.name} ({level.academicYear})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    Update Class
                  </button>
                </div>
              </form>
            </div>
        )}

        {/* COURSE MANAGEMENT */}
          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Add a Course</h3>
                <p>Create a course and associate it with a level and class.</p>
              </div>
            </div>

            <form onSubmit={addCourse}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Course Code</label>
                  <input
                    name="code"
                    value={courseForm.code}
                    onChange={updateCourseForm}
                    placeholder="Example: SWE104"
                  />
                </div>

                <div className="form-field">
                  <label>Course Name</label>
                  <input
                    name="name"
                    value={courseForm.name}
                    onChange={updateCourseForm}
                    placeholder="Enter course name"
                  />
                </div>

                <div className="form-field">
                  <label>Academic Level</label>
                  <select
                    name="levelId"
                    value={courseForm.levelId}
                    onChange={updateCourseForm}
                  >
                    {levels.map(level => (
                      <option key={level.id} value={level.id}>
                        {level.name} ({level.academicYear})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Class</label>
                  <select
                    name="classId"
                    value={courseForm.classId}
                    onChange={updateCourseForm}
                  >
                    {classes.map(cls => (
                      <option key={cls.id} value={cls.id}>
                        {cls.name} (Level {cls.levelId})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  <span>{courseForm.id ? 'Update' : 'Add'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* EDIT COURSE FORM */}
          {courses.some(course => course.id === courseForm.id) && (
            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Edit Course</h3>
                  <p>Modify the selected course details.</p>
                </div>
              </div>

              <form onSubmit={updateCourse}>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Course Code</label>
                    <input
                      name="code"
                      value={courseForm.code}
                      onChange={updateCourseForm}
                      placeholder="Example: SWE104"
                    />
                  </div>

                  <div className="form-field">
                    <label>Course Name</label>
                    <input
                      name="name"
                      value={courseForm.name}
                      onChange={updateCourseForm}
                      placeholder="Enter course name"
                    />
                  </div>

                  <div className="form-field">
                    <label>Academic Level</label>
                    <select
                      name="levelId"
                      value={courseForm.levelId}
                      onChange={updateCourseForm}
                    >
                      {levels.map(level => (
                        <option key={level.id} value={level.id}>
                          {level.name} ({level.academicYear})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Class</label>
                    <select
                      name="classId"
                      value={courseForm.classId}
                      onChange={updateCourseForm}
                    >
                      {classes.map(cls => (
                        <option key={cls.id} value={cls.id}>
                          {cls.name} (Level {cls.levelId})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    Update Course
                  </button>
                </div>
              </form>
            </div>
        )}

        {/* COURSES TABLE */}
          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Courses ({courses.length})</h3>
            </div>

            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Course Code</th>
                    <th>Course Name</th>
                    <th>Academic Level</th>
                    <th>Class</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(course => (
                    <tr key={course.id}>
                      <td>{course.code}</td>
                      <td>{course.name}</td>
                      <td>{levels.find(l => l.id === course.levelId)?.name || 'N/A'}</td>
                      <td>{classes.find(c => c.id === course.classId)?.name || 'N/A'}</td>
                      <td>
                        <button
                          className="table-action"
                          type="button"
                          onClick={() => {
                            setCourseForm({
                              code: course.code,
                              name: course.name,
                              levelId: course.levelId,
                              classId: course.classId
                            });
                          }}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* TIMETABLE */}
      {activePage === 'timetable' && (
        <>
          <div className="page-intro">
            <h2>Timetable Management</h2>
            <p>Create and manage academic schedules for classes and lecturers.</p>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Create a Timetable Entry</h3>
                <p>Enter the details of an academic session.</p>
              </div>
            </div>

            <form onSubmit={addSchedule}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Day</label>
                  <select
                    name="day"
                    value={scheduleForm.day}
                    onChange={updateScheduleForm}
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                      <option key={day}>{day}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Course</label>
                  <select
                    name="course"
                    value={scheduleForm.course}
                    onChange={updateScheduleForm}
                  >
                    <option value="">Select a course</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.name}>
                        {course.code} - {course.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Class / Level</label>
                  <select
                    name="className"
                    value={scheduleForm.className}
                    onChange={updateScheduleForm}
                  >
                    <option>Year 1</option>
                    <option>Year 2</option>
                    <option>Year 3</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Lecturer</label>
                  <select
                    name="lecturer"
                    value={scheduleForm.lecturer}
                    onChange={updateScheduleForm}
                  >
                    <option value="">Select a lecturer</option>
                    {users
                      .filter(u => u.role === 'Lecturer' && u.status === 'Active')
                      .map(u => <option key={u.id}>{u.name}</option>)}
                  </select>
                </div>

                <div className="form-field">
                <label>Session Time</label>
                <select
                  value={customTime ? 'custom' : scheduleForm.time}
                  onChange={(e) => {
                    if (e.target.value === 'custom') {
                      setCustomTime(true);
                      setScheduleForm({ ...scheduleForm, time: '' });
                    } else {
                      setCustomTime(false);
                      setScheduleForm({ ...scheduleForm, time: e.target.value });
                    }
                  }}
                >
                  <option value="">Select a time slot</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                  <option value="custom">Other time...</option>
                </select>

                {customTime && (
                  <input
                    name="time"
                    value={scheduleForm.time}
                    onChange={updateScheduleForm}
                    placeholder="Example: 09:30 - 12:00"
                    style={{ marginTop: '8px' }}
                  />
                )}
              </div>
              </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  Add to Timetable
                </button>
              </div>
            </form>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Academic Schedule</h3>
            </div>

            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Course</th>
                    <th>Class</th>
                    <th>Lecturer</th>
                    <th>Time</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {timetable.map(item => (
                    <tr key={item.id}>
                      <td>{item.day}</td>
                      <td>{item.course}</td>
                      <td>{item.className}</td>
                      <td>{item.lecturer}</td>
                      <td>{item.time}</td>
                      <td>
                        <button
                          className="table-action"
                          type="button"
                          onClick={() => removeSchedule(item.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* LECTURER RECORDS */}
      {activePage === 'lecturers' && (
        <>
          <div className="page-intro">
            <h2>Lecturer Records</h2>
            <p>
              Consult lecturer accounts, assigned courses and academic
              responsibilities.
            </p>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h3>Lecturer Directory</h3>
            </div>

            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Lecturer</th>
                    <th>Email</th>
                    <th>Assigned Courses / Scope</th>
                    <th>Account Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.filter(item => item.role === 'Lecturer').map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.assignment}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* REPORTS AND HISTORY */}
      {activePage === 'history' && (
        <>
          <div className="page-intro">
            <h2>Reports and Academic History</h2>
            <p>
              Review the information currently available in this dashboard.
              Full historical records will be connected to the database.
            </p>
          </div>

          <div className="dashboard-grid">
            <div className="stat-card">
              <p>Total Registered Users</p>
              <h3>{users.length}</h3>
            </div>
            <div className="stat-card">
              <p>Active Accounts</p>
              <h3>{users.filter(item => item.status === 'Active').length}</h3>
            </div>
            <div className="stat-card">
              <p>Academic Courses</p>
              <h3>{courses.length}</h3>
            </div>
            <div className="stat-card">
              <p>Timetable Sessions</p>
              <h3>{timetable.length}</h3>
            </div>
          </div>

          <div className="dashboard-panel">
            <h3>Available Academic Information</h3>
            <p className="section-description">
              The current demonstration contains user accounts, course
              information and timetable entries. Course follow-ups, lecturer
              activity history and period-based reports require database
              integration.
            </p>
          </div>
        </>
      )}

      {/* SETTINGS */}
      {activePage === 'settings' && (
        <>
          <div className="page-intro">
            <h2>System Settings</h2>
            <p>View basic information about the DIGILOG platform.</p>
          </div>

          <div className="dashboard-panel">
            <h3>Platform Information</h3>
            <table className="dashboard-table">
              <tbody>
                <tr>
                  <td>Platform Name</td>
                  <td>DIGILOG</td>
                </tr>
                <tr>
                  <td>Platform Description</td>
                  <td>Digital Academic Logbook & Management Platform</td>
                </tr>
                <tr>
                  <td>Version</td>
                  <td>MVP 1.0</td>
                </tr>
                <tr>
                  <td>Current Workspace</td>
                  <td>Senior Administration</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="dashboard-panel">
            <h3>Account Information</h3>
            <p className="section-description">
              Signed in as: {user?.email || 'Administrator'}
            </p>
          </div>
        </>
      )}

    </DashboardLayout>
  );
}
