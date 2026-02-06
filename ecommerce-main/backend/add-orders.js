require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');
const Product = require('./models/product');
const Order = require('./models/order');

const addOrdersForAllUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/ecommerce');
    console.log('Connected to MongoDB');
    
    // Get all users with role 'user'
    const users = await User.find({ role: 'user' });
    console.log('Found', users.length, 'users');
    
    // Get all products
    const products = await Product.find({});
    console.log('Found', products.length, 'products');
    
    if (products.length === 0) {
      console.log('No products found!');
      process.exit(1);
    }
    
    // Create orders for each user
    for (const user of users) {
      // Check if user already has orders
      const existingOrders = await Order.find({ userId: user._id.toString() });
      if (existingOrders.length > 0) {
        console.log(`User ${user.name} already has ${existingOrders.length} orders`);
        continue;
      }
      
      // Create sample orders for this user - using only available products
      const orders = [];
      
      // First order
      orders.push({
        userId: user._id.toString(),
        items: [
          {
            productId: products[0]._id.toString(),
            name: products[0].name,
            price: products[0].price,
            qty: 2
          }
        ],
        totalAmount: parseFloat(products[0].price) * 2,
        status: 'pending'
      });
      
      // Add second order only if we have at least 2 products
      if (products.length >= 2) {
        orders.push({
          userId: user._id.toString(),
          items: [
            {
              productId: products[1]._id.toString(),
              name: products[1].name,
              price: products[1].price,
              qty: 1
            }
          ],
          totalAmount: parseFloat(products[1].price),
          status: 'shipped'
        });
      }
      
      // Add third order if we have at least 3 products
      if (products.length >= 3) {
        orders.push({
          userId: user._id.toString(),
          items: [
            {
              productId: products[2]._id.toString(),
              name: products[2].name,
              price: products[2].price,
              qty: 1
            },
            {
              productId: products[0]._id.toString(),
              name: products[0].name,
              price: products[0].price,
              qty: 1
            }
          ],
          totalAmount: parseFloat(products[2].price) + parseFloat(products[0].price),
          status: 'delivered'
        });
      }
      
      await Order.insertMany(orders);
      console.log(`Created ${orders.length} orders for user: ${user.name} (${user.email})`);
    }
    
    const totalOrders = await Order.countDocuments();
    console.log(`\nTotal orders in database: ${totalOrders}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

addOrdersForAllUsers();
