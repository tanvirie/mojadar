const Product = require('../models/Product');
const { categorizeProductImage } = require('../services/aiCategorization');
const path = require('path');

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get featured products
exports.getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ featured: true }).limit(6);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single product
exports.getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create product with AI categorization
exports.createProduct = async (req, res) => {
  try {
    const { name, nameBangla, nameEnglish, weight, price, description } = req.body;
    
    if (!name || !weight || !price) {
      return res.status(400).json({
        error: 'Name, weight, and price are required'
      });
    }
    
    let aiSuggestion = null;
    
    // If image is uploaded, get AI suggestion
    if (req.file) {
      const imagePath = req.file.path;
      const categorization = await categorizeProductImage(imagePath);
      aiSuggestion = {
        category: categorization.category,
        confidence: categorization.confidence,
        timestamp: new Date()
      };
    }
    
    const newProduct = new Product({
      name,
      nameBangla: nameBangla || name,
      nameEnglish: nameEnglish || name,
      category: aiSuggestion?.category || 'Honey',
      weight,
      price: parseFloat(price),
      description: description || '',
      image: req.file ? `/uploads/${req.file.filename}` : null,
      aiSuggestion
    });
    
    await newProduct.save();
    
    res.status(201).json({
      success: true,
      product: newProduct,
      aiSuggestion
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, weight, price, description, nameEnglish, nameBangla, featured } = req.body;
    
    const updateData = {
      name,
      category,
      weight,
      price: parseFloat(price),
      description,
      nameEnglish,
      nameBangla,
      featured
    };
    
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }
    
    const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
