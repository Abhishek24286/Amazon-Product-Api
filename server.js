const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const TodoList = require('./product-data.js');

const app = express();

app.use(cors());

/*
  IMPORTANT:
  This makes "images" folder publicly accessible
*/
app.use('/images', express.static(path.join(__dirname, 'images')));

// Home route
app.get('/', (req, res) => {
  res.send('Product API is running');
});

// Get all products
app.get('/product/api', (req, res) => {
  res.json(TodoList);
});

// Get all products (optional duplicate route)
app.get('/products', (req, res) => {
  res.json(TodoList);
});

// Get single product by ID
app.get('/product/api/:id', (req, res) => {

  const product = TodoList.find(
    item => item.id === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  res.json(product);
});


const PORT = process.env.SERVER_PORT;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});