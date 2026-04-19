const express = require('express');
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

const router = express.Router();

// Create first admin
router.post('/setup', adminController.createFirstAdmin);

// Login
router.post('/login', adminController.adminLogin);

// Verify token
router.get('/verify', auth, adminController.verifyToken);

module.exports = router;
