const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true,
      trim: true
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    productName: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    weight: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      default: 1
    },
    paymentMethod: {
      type: String,
      default: 'bKash',
      enum: ['bKash', 'Nagad', 'Rocket']
    },
    transactionId: {
      type: String,
      required: true
    },
    status: {
      type: String,
      default: 'PENDING',
      enum: ['PENDING', 'VERIFYING', 'CONFIRMED']
    },
    deliveryArea: {
      type: String,
      default: 'Default'
    },
    deliveryCharge: {
      type: Number,
      default: 130
    },
    estimatedDeliveryTime: {
      type: String,
      default: '48 hours'
    },
    totalPrice: {
      type: Number,
      required: true
    },
    adminNotes: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Order', orderSchema);
