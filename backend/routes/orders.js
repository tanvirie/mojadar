const express = require('express');
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/', orderController.createOrder);
router.get('/:id', orderController.getOrder);

// Admin routes
router.get('/', auth, orderController.getAllOrders);
router.get('/status/:status', auth, orderController.getOrdersByStatus);
router.put('/:id/status', auth, orderController.updateOrderStatus);
router.get('/admin/stats', auth, orderController.getOrderStats);

module.exports = router;
