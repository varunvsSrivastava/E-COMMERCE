require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');

const checkUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/ecommerce');
    console.log('Connected to MongoDB');
    
    const users = await User.find({});
    console.log('Total users:', users.length);
    
    users.forEach((user, i) => {
      console.log(`\nUser ${i + 1}:`);
      console.log('  ID:', user._id);
      console.log('  Name:', user.name);
      console.log('  Email:', user.email);
      console.log('  Role:', user.role);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkUsers();
