// app.js
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const mongoURL = process.env.MONGO_URL || 'mongodb://localhost:27017/products';

mongoose.connect(mongoURL)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

const Product = mongoose.model('Product', {
  name: String,
  price: Number,
  description: String
});

// Health check
app.get('/', (req, res) => {
  res.send('Welcome to ShopEasy Product Service 🚀');
});

// Get all products
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add a product
app.post('/products', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json({ message: 'Product added successfully', product });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Product service running on port ${PORT}`));
