const express = require('express');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// Admin: List all users (to assign tasks)
router.get('/', auth, authorize('Admin'), async (req, res) => {
  try {
    const users = await User.find({ role: 'User' }).select('name email');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
