require('dotenv').config();
const mongoose = require('mongoose');
const Order = require('./models/order');

const checkOrders = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/ecommerce');
    console.log('Connected to MongoDB');
    
    const orders = await Order.find({});
    console.log('Total orders:', orders.length);
    
    orders.forEach((order, i) => {
      console.log(`\nOrder ${i + 1}:`);
      console.log('  ID:', order._id);
      console.log('  User ID:', order.userId);
      console.log('  Total Amount:', order.totalAmount);
      console.log('  Status:', order.status);
      console.log('  Items:', order.items.length);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkOrders();
