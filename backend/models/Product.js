const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    nameEnglish: {
      type: String,
      trim: true
    },
    nameBangla: {
      type: String,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Honey',
        'Gur',
        'Dates',
        'Fruits',
        'Chia Seed',
        'Honey Nuts',
        'Seed Mix',
        'Chui Jhal'
      ]
    },
    description: {
      type: String,
      default: ''
    },
    weight: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    image: {
      type: String,
      default: null
    },
    aiSuggestion: {
      category: String,
      confidence: Number,
      timestamp: Date
    },
    stock: {
      type: Number,
      default: 100
    },
    featured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);
