// seeds.js in backend/ root
require('dotenv').config();
const mongoose = require('mongoose');

// Import models from the models folder
const User = require('./models/User');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    // Clear previous data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Seed Users
    await User.insertMany([
      { name: 'Alice', email: 'alice@example.com', password: 'alice123' },
      { name: 'Bob', email: 'bob@example.com', password: 'bob123' }
    ]);

    // Seed Products
    await Product.insertMany([
      { name: 'Product 1', price: 10.99, description: 'First product' },
      { name: 'Product 2', price: 24.99, description: 'Second product' }
    ]);

    console.log("Seed data inserted");
    mongoose.disconnect();
  })
  .catch(err => console.log(err));
