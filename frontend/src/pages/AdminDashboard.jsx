import { useState, useEffect } from 'react';
import api from '../api/api';

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', assignedTo: '', priority: 'Medium' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    const res = await api.get('/tasks');
    setTasks(res.data);
  };

  const fetchUsers = async () => {
    const res = await api.get('/users');
    setUsers(res.data);
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', newTask);
      setMessage('Task created successfully');
      setNewTask({ title: '', description: '', assignedTo: '', priority: 'Medium' });
      fetchTasks();
    } catch (err) {
      setMessage('Error creating task');
    }
  };

  return (
    <div className="dashboard admin-dashboard">
      <header>
        <h1>Admin Dashboard</h1>
        <button onClick={() => { localStorage.clear(); window.location.reload(); }}>Logout</button>
      </header>

      <section className="task-creation">
        <h2>Create New Task</h2>
        {message && <p>{message}</p>}
        <form onSubmit={createTask}>
          <input type="text" placeholder="Title" value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} required />
          <textarea placeholder="Description" value={newTask.description} onChange={(e) => setNewTask({...newTask, description: e.target.value})} required />
          <select value={newTask.assignedTo} onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})} required>
            <option value="">Assign To...</option>
            {users.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
          </select>
          <select value={newTask.priority} onChange={(e) => setNewTask({...newTask, priority: e.target.value})}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button type="submit">Create Task</button>
        </form>
      </section>

      <section className="task-list">
        <h2>All Tasks</h2>
        <div className="task-grid">
          {tasks.map(task => (
            <div key={task._id} className={`task-card ${task.priority.toLowerCase()}`}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <div className="task-meta">
                <span>Assigned to: {task.assignedTo?.name}</span>
                <span>Status: {task.status}</span>
                <span>Priority: {task.priority}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
