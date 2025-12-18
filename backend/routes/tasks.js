const express = require('express');
const Task = require('../models/Task');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// Admin: Create task
router.post('/', auth, authorize('Admin'), async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      createdBy: req.user.id
    });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// All: Get tasks (Admin sees all, User sees assigned)
router.get('/', auth, async (req, res) => {
  try {
    const query = req.user.role === 'Admin' ? {} : { assignedTo: req.user.id };
    const tasks = await Task.find(query).populate('assignedTo', 'name email').populate('createdBy', 'name');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// All: Update task status (Users can update status, Admin can update anything)
router.patch('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (req.user.role !== 'Admin' && task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const updates = req.user.role === 'Admin' ? req.body : { status: req.body.status };
    Object.assign(task, updates);
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
