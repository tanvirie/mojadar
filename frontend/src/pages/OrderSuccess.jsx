import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-amber-50 py-12 px-4 flex items-center">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mb-6"
          >
            <FiCheckCircle size={100} className="text-green-500" />
          </motion.div>

          <h1 className="text-5xl font-bold text-amber-900 mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-amber-700 text-lg mb-6">
            Thank you for your order. আমাদের টিম শীঘ্রই আপনার অর্ডার যাচাই করবে।
          </p>

          <div className="bg-gradient-to-br from-amber-100 to-yellow-50 rounded-xl p-8 mb-8 border-2 border-amber-300">
            <h2 className="font-bold text-amber-900 text-lg mb-4">
              Next Steps:
            </h2>
            <ul className="text-left space-y-3 text-amber-800">
              <li>✓ আমরা আপনার bKash পেমেন্ট যাচাই করব</li>
              <li>✓ অর্ডার নিশ্চিত হলে আপনি নোটিফিকেশন পাবেন</li>
              <li>✓ দ্রুত ডেলিভারির জন্য প্রস্তুত থাকুন</li>
              <li>✓ যেকোনো প্রশ্নের জন্য WhatsApp করুন: 01703344341</li>
            </ul>
          </div>

          <div className="space-y-4">
            <Link
              to="/products"
              className="inline-block w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-lg font-bold hover:shadow-lg transition"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="inline-block w-full border-2 border-amber-400 text-amber-900 py-3 rounded-lg font-bold hover:bg-amber-50 transition"
            >
              Back to Home
            </Link>
          </div>

          <p className="text-amber-600 text-sm mt-6">
            একটি লাইভ চ্যাটের জন্য WhatsApp করুন →{' '}
            <a
              href="https://wa.me/8801703344341"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-green-600 hover:text-green-700"
            >
              01703344341
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccess;
