import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store';
import { orderService } from '../services';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    transactionId: ''
  });

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.customerName || !formData.phone || !formData.address || !formData.transactionId) {
      toast.error('Please fill all fields');
      return;
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    try {
      setLoading(true);

      // Create orders for each item in cart
      for (const item of cart) {
        await orderService.createOrder({
          customerName: formData.customerName,
          phone: formData.phone,
          address: formData.address,
          productId: item._id,
          productName: item.nameBangla || item.name,
          category: item.category,
          weight: item.weight,
          price: item.price,
          quantity: item.quantity,
          transactionId: formData.transactionId
        });
      }

      clearCart();
      toast.success('Order placed successfully!');
      navigate('/order-success');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-amber-50 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-2xl text-amber-600 font-semibold mb-4">
            Your cart is empty
          </p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-bold hover:shadow-lg transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-amber-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/cart')}
            className="flex items-center gap-2 text-amber-700 hover:text-amber-900 font-semibold mb-4"
          >
            <FiArrowLeft /> Back to Cart
          </button>
          <h1 className="text-4xl font-bold text-amber-900">
            Checkout
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-amber-900 mb-6">
                  Delivery Information
                </h2>

                <div>
                  <label className="block text-amber-900 font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="আপনার নাম"
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-amber-900 font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="01700000000"
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-amber-900 font-semibold mb-2">
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="আপনার সম্পূর্ণ ঠিকানা"
                    rows="4"
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  ></textarea>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-amber-900 mb-6">
                  Payment Method
                </h2>

                <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 mb-4">
                  <p className="font-bold text-green-900">bKash Payment</p>
                  <p className="text-green-800 mt-2">
                    Send money to: <span className="font-bold">01703344341</span>
                  </p>
                </div>

                <div>
                  <label className="block text-amber-900 font-semibold mb-2">
                    bKash Transaction ID
                  </label>
                  <input
                    type="text"
                    name="transactionId"
                    value={formData.transactionId}
                    onChange={handleChange}
                    placeholder="Transaction ID (e.g., 123456789)"
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  />
                  <p className="text-sm text-amber-600 mt-2">
                    Enter the transaction ID after sending money via bKash
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:shadow-lg text-white py-4 rounded-lg font-bold text-lg transition disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Place Order'}
              </motion.button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-amber-100 to-yellow-50 rounded-xl p-6 shadow-lg h-fit sticky top-24"
          >
            <h2 className="text-2xl font-bold text-amber-900 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-amber-200">
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between">
                  <div>
                    <p className="font-semibold text-amber-900">
                      {item.nameBangla}
                    </p>
                    <p className="text-sm text-amber-600">
                      {item.quantity}x ৳{item.price}
                    </p>
                  </div>
                  <p className="font-bold text-amber-700">
                    ৳{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pb-6 border-b border-amber-200">
              <div className="flex justify-between text-amber-700">
                <span>Subtotal:</span>
                <span>৳{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-amber-700">
                <span>Shipping:</span>
                <span className="text-sm">Auto-calculated</span>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <span className="text-lg font-bold text-amber-900">Total:</span>
              <span className="text-2xl font-bold text-amber-700">
                ৳{totalPrice.toLocaleString()}
              </span>
            </div>

            <p className="text-xs text-amber-600 mt-4 text-center">
              Shipping charge will be added based on your delivery location
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
