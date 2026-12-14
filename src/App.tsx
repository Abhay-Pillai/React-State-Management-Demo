
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

type Priority = "High" | "Medium" | "Low";

type Task = {
  id: number;
  title: string;
  category: string;
  description: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
};

type Page =
  | "Dashboard"
  | "My Tasks"
  | "Pending"
  | "Completed"
  | "Calendar"
  | "Profile"
  | "Settings";

const categories = [
  "React Fundamentals",
  "JSX",
  "Components",
  "Props",
  "State Management",
  "React Hooks",
  "Event Handling",
  "Forms",
  "React Router",
  "API Integration",
  "TypeScript",
  "Context API",
  "Redux",
  "Performance Optimization",
  "Testing",
  "Projects",
];

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Understand React Fundamentals",
    category: "React Fundamentals",
    description:
      "Learn what React is, its features, virtual DOM, component-based architecture and how React applications work.",
    dueDate: "2026-12-13",
    priority: "High",
    completed: true,
  },
  {
    id: 2,
    title: "Practice JSX",
    category: "JSX",
    description:
      "Understand JSX syntax, expressions, attributes, fragments and embedding JavaScript inside JSX.",
    dueDate: "2026-12-14",
    priority: "Medium",
    completed: false,
  },
  {
    id: 3,
    title: "Create Functional Components",
    category: "Components",
    description:
      "Learn how to create reusable components, organize component files and render components.",
    dueDate: "2026-12-15",
    priority: "High",
    completed: false,
  },
  {
    id: 4,
    title: "Learn Props and Data Passing",
    category: "Props",
    description:
      "Understand props, passing data between components, destructuring props and default values.",
    dueDate: "2026-12-16",
    priority: "Medium",
    completed: false,
  },
  {
    id: 5,
    title: "Practice State Management",
    category: "State Management",
    description:
      "Understand component state, useState, state updates and how React re-renders components.",
    dueDate: "2026-12-17",
    priority: "High",
    completed: false,
  },
  {
    id: 6,
    title: "Learn React Hooks",
    category: "React Hooks",
    description:
      "Practice useState, useEffect, useMemo, useCallback and useRef hooks.",
    dueDate: "2026-12-18",
    priority: "High",
    completed: false,
  },
  {
    id: 7,
    title: "Build a React Task Management Project",
    category: "Projects",
    description:
      "Apply React concepts by building a practical task management application.",
    dueDate: "2026-12-20",
    priority: "High",
    completed: false,
  },
];

const navigation: { name: Page; icon: string }[] = [
  { name: "Dashboard", icon: "▦" },
  { name: "My Tasks", icon: "☷" },
  { name: "Pending", icon: "◷" },
  { name: "Completed", icon: "✓" },
  { name: "Calendar", icon: "▣" },
  { name: "Profile", icon: "♙" },
  { name: "Settings", icon: "⚙" },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("react-learning-tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [page, setPage] = useState<Page>("Dashboard");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [priorityFilter, setPriorityFilter] = useState("All Priorities");
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [darkMode, setDarkMode] = useState(false);

  const [profile, setProfile] = useState({
    name: "Abhay Pillai",
    email: "",
    role: "React Learner",
  });

  const [form, setForm] = useState({
    title: "",
    category: "React Fundamentals",
    description: "",
    dueDate: new Date().toISOString().slice(0, 10),
    priority: "Medium" as Priority,
  });

  useEffect(() => {
    localStorage.setItem("react-learning-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completedTasks = tasks.filter((task) => task.completed);
  const pendingTasks = tasks.filter((task) => !task.completed);

  const progress = tasks.length
    ? Math.round((completedTasks.length / tasks.length) * 100)
    : 0;

  const descriptions: Record<Page, string> = {
    Dashboard: "Monitor your React learning activities and overall progress.",
    "My Tasks": "View, organize and manage all your learning tasks.",
    Pending: "Track the topics and activities you still need to complete.",
    Completed: "Review your successfully completed learning activities.",
    Calendar: "Manage your learning schedule and upcoming deadlines.",
    Profile: "View and update your student profile information.",
    Settings: "Manage your learning workspace preferences.",
  };

  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const text = search.toLowerCase();

        const matchesSearch =
          task.title.toLowerCase().includes(text) ||
          task.category.toLowerCase().includes(text) ||
          task.description.toLowerCase().includes(text);

        const matchesCategory =
          categoryFilter === "All Categories" ||
          task.category === categoryFilter;

        const matchesPriority =
          priorityFilter === "All Priorities" ||
          task.priority === priorityFilter;

        const matchesStatus =
          page === "Pending"
            ? !task.completed
            : page === "Completed"
              ? task.completed
              : true;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesPriority &&
          matchesStatus
        );
      }),
    [tasks, search, categoryFilter, priorityFilter, page]
  );

  const openAddModal = () => {
    setEditingTask(null);
    setForm({
      title: "",
      category: "React Fundamentals",
      description: "",
      dueDate: new Date().toISOString().slice(0, 10),
      priority: "Medium",
    });
    setShowModal(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      category: task.category,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority,
    });
    setShowModal(true);
  };

  const saveTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.title.trim()) return;

    if (editingTask) {
      setTasks((previous) =>
        previous.map((task) =>
          task.id === editingTask.id ? { ...task, ...form } : task
        )
      );
    } else {
      setTasks((previous) => [
        { id: Date.now(), ...form, completed: false },
        ...previous,
      ]);
    }

    setShowModal(false);
  };

  const toggleTask = (id: number) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: number) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((previous) => previous.filter((task) => task.id !== id));
    }
  };

  const TaskList = ({ items }: { items: Task[] }) => (
    <div className="task-list">
      {items.length === 0 ? (
        <div className="empty-state">
          <span>☷</span>
          <h3>No tasks available</h3>
          <p>Add a new task or adjust your filters.</p>
        </div>
      ) : (
        items.map((task) => (
          <article className="task-row" key={task.id}>
            <div className="task-check">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                aria-label={`Complete ${task.title}`}
              />
            </div>

            <div className="task-main">
              <h4 className={task.completed ? "task-done" : ""}>
                {task.title}
              </h4>

              <p>{task.description}</p>

              <div className="task-meta">
                <span className="category-tag">{task.category}</span>
                <span>Due Date: {task.dueDate}</span>
              </div>
            </div>

            <span className={`priority ${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>

            <span className={`status ${task.completed ? "done" : "waiting"}`}>
              {task.completed ? "Completed" : "Pending"}
            </span>

            <div className="task-actions">
              <button
                className="icon-btn"
                title="Edit task"
                onClick={() => openEditModal(task)}
              >
                ✎
              </button>

              <button
                className="icon-btn delete-btn"
                title="Delete task"
                onClick={() => deleteTask(task.id)}
              >
                ×
              </button>
            </div>
          </article>
        ))
      )}
    </div>
  );

  const renderDashboard = () => (
    <>
      <section className="welcome-banner">
        <div>
          <span className="welcome-label">YOUR LEARNING WORKSPACE</span>
          <h2>Welcome back!</h2>
          <p>
            Keep learning, keep growing. Every completed task brings you
            closer to your learning goals.
          </p>
        </div>

        <button className="primary-btn" onClick={openAddModal}>
          + Add New Task
        </button>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue-icon">☷</div>
          <div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
            <span>All learning activities</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange-icon">◷</div>
          <div>
            <p>Pending Tasks</p>
            <h2>{pendingTasks.length}</h2>
            <span>Tasks to complete</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green-icon">✓</div>
          <div>
            <p>Completed Tasks</p>
            <h2>{completedTasks.length}</h2>
            <span>Successfully finished</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple-icon">▦</div>
          <div>
            <p>Learning Progress</p>
            <h2>{progress}%</h2>
            <span>Overall completion</span>
          </div>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Learning Tasks</h3>
              <p>Your learning activities and upcoming work</p>
            </div>

            <button
              className="text-btn"
              onClick={() => setPage("My Tasks")}
            >
              View All →
            </button>
          </div>

          <TaskList items={tasks.slice(0, 6)} />
        </div>

        <div className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <h3>Learning Progress</h3>
              <p>Your overall performance</p>
            </div>
          </div>

          <div className="progress-content">
            <div
              className="progress-circle"
              style={{ "--progress": `${progress}%` } as React.CSSProperties}
            >
              <div>
                <strong>{progress}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <div className="progress-legend">
              <div>
                <i className="legend-dot completed-dot" />
                Completed <b>{completedTasks.length}</b>
              </div>
              <div>
                <i className="legend-dot pending-dot" />
                Pending <b>{pendingTasks.length}</b>
              </div>
            </div>

            <div className="progress-summary">
              <h4>Keep moving forward!</h4>
              <p>
                Continue completing your React learning activities.
                Your progress automatically updates when you finish a task.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="panel category-panel">
        <div className="panel-heading">
          <div>
            <h3>React Learning Roadmap</h3>
            <p>Explore all concepts included in your learning workspace</p>
          </div>
          <span className="category-tag">{categories.length} Categories</span>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => {
            const categoryTasks = tasks.filter(
              (task) => task.category === category
            );
            const done = categoryTasks.filter(
              (task) => task.completed
            ).length;

            return (
              <div className="category-card" key={category}>
                <div className="category-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h4>{category}</h4>
                  <p>
                    {categoryTasks.length} Tasks · {done} Completed
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );

  const renderTasksPage = () => (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>{page}</h3>
          <p>{descriptions[page]}</p>
        </div>

        <button className="primary-btn" onClick={openAddModal}>
          + Add Task
        </button>
      </div>

      <div className="filter-bar">
        <input
          className="search-input"
          placeholder="Search learning tasks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option>All Categories</option>
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
        >
          <option>All Priorities</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <TaskList items={filteredTasks} />
    </section>
  );

  const renderCalendar = () => {
    const [year, month] = selectedDate.split("-").map(Number);
    const monthIndex = month - 1;
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();

    const days = Array.from(
      { length: firstDay + daysInMonth },
      (_, index) => (index < firstDay ? 0 : index - firstDay + 1)
    );

    const selectedTasks = tasks.filter(
      (task) => task.dueDate === selectedDate
    );

    return (
      <section className="calendar-layout">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Learning Calendar</h3>
              <p>View your learning schedule by date</p>
            </div>

            <input
              type="month"
              value={selectedDate.slice(0, 7)}
              onChange={(event) =>
                setSelectedDate(`${event.target.value}-01`)
              }
            />
          </div>

          <div className="calendar-month-title">
            {new Date(year, monthIndex).toLocaleString("default", {
              month: "long",
            })}{" "}
            {year}
          </div>

          <div className="calendar-grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (
                <div className="calendar-weekday" key={day}>
                  {day}
                </div>
              )
            )}

            {days.map((day, index) => {
              const date = day
                ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                : "";

              const hasTask = tasks.some(
                (task) => task.dueDate === date
              );

              return (
                <button
                  key={index}
                  disabled={!day}
                  className={`calendar-day ${
                    selectedDate === date ? "selected-day" : ""
                  }`}
                  onClick={() => setSelectedDate(date)}
                >
                  {day || ""}
                  {hasTask && <i />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Scheduled Tasks</h3>
              <p>{selectedDate}</p>
            </div>
            <button className="primary-btn" onClick={openAddModal}>
              + Add
            </button>
          </div>

          <TaskList items={selectedTasks} />
        </div>
      </section>
    );
  };

  const renderProfile = () => (
    <section className="panel settings-panel">
      <div className="panel-heading">
        <div>
          <h3>Student Profile</h3>
          <p>Manage your personal learning information</p>
        </div>
      </div>

      <div className="profile-header">
        <div className="avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.role}</p>
        </div>
      </div>

      <form
        className="settings-form"
        onSubmit={(event) => {
          event.preventDefault();
          alert("Profile updated successfully!");
        }}
      >
        <label>
          Student Full Name
          <input
            value={profile.name}
            onChange={(event) =>
              setProfile({ ...profile, name: event.target.value })
            }
            required
          />
        </label>

        <label>
          Email Address
          <input
            type="email"
            placeholder="Enter your email"
            value={profile.email}
            onChange={(event) =>
              setProfile({ ...profile, email: event.target.value })
            }
          />
        </label>

        <label>
          Learning Role
          <input
            value={profile.role}
            onChange={(event) =>
              setProfile({ ...profile, role: event.target.value })
            }
          />
        </label>

        <button className="primary-btn" type="submit">
          Save Profile
        </button>
      </form>
    </section>
  );

  const renderSettings = () => (
    <section className="panel settings-panel">
      <div className="panel-heading">
        <div>
          <h3>Workspace Settings</h3>
          <p>Customize your learning workspace</p>
        </div>
      </div>

      <div className="setting-item">
        <div>
          <h4>Dark Mode</h4>
          <p>Switch between light and dark appearance.</p>
        </div>

        <label className="switch">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(event) => setDarkMode(event.target.checked)}
          />
          <span />
        </label>
      </div>

      <div className="setting-item">
        <div>
          <h4>Reset Sample Tasks</h4>
          <p>Restore the original React learning activities.</p>
        </div>

        <button
          className="danger-outline"
          onClick={() => {
            if (window.confirm("Restore the sample tasks?")) {
              setTasks(initialTasks);
            }
          }}
        >
          Reset Tasks
        </button>
      </div>

      <div className="setting-item">
        <div>
          <h4>Clear Workspace</h4>
          <p>Remove all tasks from your workspace.</p>
        </div>

        <button
          className="danger-outline"
          onClick={() => {
            if (window.confirm("Delete all tasks?")) {
              setTasks([]);
            }
          }}
        >
          Clear All
        </button>
      </div>
    </section>
  );

  return (
    <div className={`app-shell ${darkMode ? "dark-theme" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">R</div>
          <div>
            <h2>LearnTrack</h2>
            <span>STUDENT WORKSPACE</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => {
                setPage(item.name);
                setSearch("");
                setCategoryFilter("All Categories");
                setPriorityFilter("All Priorities");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}

              {item.name === "Pending" && pendingTasks.length > 0 && (
                <span className="nav-count">{pendingTasks.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-progress">
            <span>Learning progress</span>
            <strong>{progress}%</strong>
            <div className="mini-progress">
              <div style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="sidebar-user">
            <div className="user-avatar">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{profile.role}</strong>
              <span>Student Workspace</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <div className="breadcrumb">
              Workspace / <strong>{page}</strong>
            </div>
            <h1>{page}</h1>
          </div>

          <div className="topbar-actions">
            <button className="top-add-btn" onClick={openAddModal}>
              + New Task
            </button>

            <div className="header-student">
              <div className="top-avatar">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <span>{profile.name}</span>
            </div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-intro dashboard-title-bar">
            <h2>{page === "Dashboard" ? "Dashboard Overview" : page}</h2>
            <p>{descriptions[page]}</p>
          </div>

          {page === "Dashboard" && renderDashboard()}

          {(page === "My Tasks" ||
            page === "Pending" ||
            page === "Completed") &&
            renderTasksPage()}

          {page === "Calendar" && renderCalendar()}
          {page === "Profile" && renderProfile()}
          {page === "Settings" && renderSettings()}
        </div>
      </main>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="task-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>{editingTask ? "Edit Learning Task" : "Add New Task"}</h2>
                <p>Enter the details of your learning activity.</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={saveTask}>
              <label>
                Task Title *
                <input
                  required
                  placeholder="Enter task title"
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                />
              </label>

              <label>
                Learning Category
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                >
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>

              <label>
                Task Description
                <textarea
                  rows={4}
                  placeholder="Describe what you need to learn..."
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                />
              </label>

              <div className="form-row">
                <label>
                  Due Date
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(event) =>
                      setForm({ ...form, dueDate: event.target.value })
                    }
                  />
                </label>

                <label>
                  Priority
                  <select
                    value={form.priority}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        priority: event.target.value as Priority,
                      })
                    }
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </label>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingTask ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
