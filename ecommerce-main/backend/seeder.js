require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/user');
const Seller = require('./models/seller');
const Product = require('./models/product');
const Order = require('./models/order');
const bcrypt = require('bcrypt');

connectDB();

const seed = async () => {
  try {
    await User.deleteMany();
    await Seller.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    const salt = bcrypt.genSaltSync(10);
    const adminPass = bcrypt.hashSync('admin123', salt);
    const userPass = bcrypt.hashSync('user123', salt);
    const sellerPass = bcrypt.hashSync('seller123', salt);

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPass,
      role: 'admin',
      isVerified: true,
    });

    const user = await User.create({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: userPass,
      role: 'user',
      isVerified: true,
    });

    const sellerUser = await User.create({
      name: 'Shop Owner',
      email: 'seller@example.com',
      password: sellerPass,
      role: 'seller',
      isVerified: true,
    });

    const seller = await Seller.create({
      userId: sellerUser._id.toString(),
      firstName: 'Shop',
      lastName: 'Owner',
      phone: '1234567890',
      email: 'seller@example.com',
      website: 'https://seller.example.com',
      address: '123 Market St',
      status: 'approved',
    });

    const products = [
      {
        sellerId: sellerUser._id.toString(),
        name: 'Sample Headphones',
        description: 'Comfortable over-ear headphones with great sound.',
        category: 'Electronics',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Headphones',
        productLink: 'https://example.com/products/headphones',
        rating: 4,
        price: '79.99',
        count: 25,
      },
      {
        sellerId: sellerUser._id.toString(),
        name: 'Travel Backpack',
        description: 'Durable backpack with multiple compartments.',
        category: 'Bags',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Backpack',
        productLink: 'https://example.com/products/backpack',
        rating: 4,
        price: '49.99',
        count: 40,
      },
      {
        sellerId: sellerUser._id.toString(),
        name: 'Coffee Mug',
        description: 'Ceramic mug, 350ml capacity, dishwasher safe.',
        category: 'Home',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Mug',
        productLink: 'https://example.com/products/mug',
        rating: 3,
        price: '9.99',
        count: 100,
      },
      {
        sellerId: sellerUser._id.toString(),
        name: 'Smart Watch',
        description: 'Fitness tracking, notifications, and long battery life.',
        category: 'Electronics',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Smart+Watch',
        productLink: 'https://example.com/products/smart-watch',
        rating: 4,
        price: '119.99',
        count: 30,
      },
    ];

    const createdProducts = await Product.insertMany(products);

    // Create sample orders
    const orders = [
      {
        userId: user._id.toString(),
        items: [
          {
            productId: createdProducts[0]._id.toString(),
            name: createdProducts[0].name,
            price: createdProducts[0].price,
            qty: 2
          },
          {
            productId: createdProducts[1]._id.toString(),
            name: createdProducts[1].name,
            price: createdProducts[1].price,
            qty: 1
          }
        ],
        totalAmount: (parseFloat(createdProducts[0].price) * 2 + parseFloat(createdProducts[1].price)),
        status: 'pending'
      },
      {
        userId: user._id.toString(),
        items: [
          {
            productId: createdProducts[2]._id.toString(),
            name: createdProducts[2].name,
            price: createdProducts[2].price,
            qty: 3
          }
        ],
        totalAmount: (parseFloat(createdProducts[2].price) * 3),
        status: 'shipped'
      },
      {
        userId: user._id.toString(),
        items: [
          {
            productId: createdProducts[0]._id.toString(),
            name: createdProducts[0].name,
            price: createdProducts[0].price,
            qty: 1
          }
        ],
        totalAmount: parseFloat(createdProducts[0].price),
        status: 'delivered'
      }
    ];

    await Order.insertMany(orders);

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seed();
