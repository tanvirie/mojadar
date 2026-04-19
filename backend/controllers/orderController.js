const Order = require('../models/Order');
const { getDeliveryInfo } = require('../services/deliveryService');

// Create order
exports.createOrder = async (req, res) => {
  try {
    const {
      customerName,
      phone,
      address,
      productId,
      productName,
      category,
      weight,
      price,
      quantity = 1,
      transactionId
    } = req.body;
    
    // Validation
    if (!customerName || !phone || !address || !productName || !transactionId) {
      return res.status(400).json({
        error: 'Missing required fields'
      });
    }
    
    // Get delivery info
    const deliveryInfo = getDeliveryInfo(address);
    const totalPrice = (price * quantity) + deliveryInfo.deliveryCharge;
    
    const newOrder = new Order({
      customerName,
      phone,
      address,
      productId,
      productName,
      category,
      weight,
      price,
      quantity,
      transactionId,
      ...deliveryInfo,
      totalPrice,
      status: 'PENDING'
    });
    
    await newOrder.save();
    
    res.status(201).json({
      success: true,
      order: newOrder,
      message: 'Order created successfully. Admin will verify payment soon.'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all orders (admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get orders by status (admin)
exports.getOrdersByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const orders = await Order.find({ status }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single order
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update order status (admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    
    if (!['PENDING', 'VERIFYING', 'CONFIRMED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const order = await Order.findByIdAndUpdate(
      id,
      { status, adminNotes: adminNotes || '' },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get order statistics (admin)
exports.getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'PENDING' });
    const verifyingOrders = await Order.countDocuments({ status: 'VERIFYING' });
    const confirmedOrders = await Order.countDocuments({ status: 'CONFIRMED' });
    
    res.json({
      totalOrders,
      pendingOrders,
      verifyingOrders,
      confirmedOrders
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
