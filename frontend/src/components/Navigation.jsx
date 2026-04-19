import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiShoppingCart, FiPhone } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Navigation = ({ cartCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 backdrop-blur-md bg-white/90 shadow-lg border-b border-amber-100/20"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-amber-400/50">
              <span className="text-xl font-bold text-white">ম</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-amber-900">মজাদার</div>
              <div className="text-xs text-amber-600">Mojadar</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-amber-900 hover:text-amber-700 font-medium transition">
              Home
            </Link>
            <Link to="/products" className="text-amber-900 hover:text-amber-700 font-medium transition">
              Products
            </Link>
            <Link to="/about" className="text-amber-900 hover:text-amber-700 font-medium transition">
              About
            </Link>
            <Link to="/contact" className="text-amber-900 hover:text-amber-700 font-medium transition">
              Contact
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="relative p-2 hover:bg-amber-50 rounded-full transition"
            >
              <FiShoppingCart size={24} className="text-amber-900" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <a
              href="https://wa.me/8801703344341"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full transition"
            >
              <FiPhone size={18} />
              <span className="text-sm">WhatsApp</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
            >
              {isOpen ? (
                <FiX size={24} className="text-amber-900" />
              ) : (
                <FiMenu size={24} className="text-amber-900" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 border-t border-amber-100/20"
          >
            <Link to="/" className="block py-2 px-2 text-amber-900 hover:bg-amber-50 rounded">
              Home
            </Link>
            <Link to="/products" className="block py-2 px-2 text-amber-900 hover:bg-amber-50 rounded">
              Products
            </Link>
            <Link to="/about" className="block py-2 px-2 text-amber-900 hover:bg-amber-50 rounded">
              About
            </Link>
            <Link to="/contact" className="block py-2 px-2 text-amber-900 hover:bg-amber-50 rounded">
              Contact
            </Link>
            <a
              href="https://wa.me/8801703344341"
              target="_blank"
              rel="noreferrer"
              className="block py-2 px-2 text-green-600 hover:bg-green-50 rounded"
            >
              WhatsApp
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;
