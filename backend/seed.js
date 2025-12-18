require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager');
    
    const adminExists = await User.findOne({ role: 'Admin' });
    if (adminExists) {
      console.log('Admin already exists');
      process.exit(0);
    }

    const admin = new User({
      name: 'Master Admin',
      email: 'admin@taskmanager.com',
      password: 'adminpassword123',
      role: 'Admin'
    });

    await admin.save();
    console.log('Admin user seeded successfully');
    console.log('Email: admin@taskmanager.com');
    console.log('Password: adminpassword123');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding admin:', err);
    process.exit(1);
  }
};

seedAdmin();
