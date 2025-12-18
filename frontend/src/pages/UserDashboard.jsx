import { useState, useEffect } from 'react';
import api from '../api/api';

const UserDashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await api.get('/tasks');
    setTasks(res.data);
  };

  const updateStatus = async (taskId, newStatus) => {
    try {
      await api.patch(`/tasks/${taskId}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="dashboard user-dashboard">
      <header>
        <h1>My Tasks</h1>
        <button onClick={() => { localStorage.clear(); window.location.reload(); }}>Logout</button>
      </header>

      <div className="task-grid">
        {tasks.length === 0 && <p>No tasks assigned to you yet.</p>}
        {tasks.map(task => (
          <div key={task._id} className={`task-card ${task.priority.toLowerCase()}`}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="task-meta">
              <span>Priority: {task.priority}</span>
              <span>Status: 
                <select value={task.status} onChange={(e) => updateStatus(task._id, e.target.value)}>
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
