import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiPhone, FiMessageCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gradient-to-b from-amber-900 to-amber-950 text-amber-50 py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-4xl">🍯</span>
              মজাদার - Mojadar
            </h3>
            <p className="text-amber-100 mb-6">
              "Purity You Can Trust. Taste You'll Remember."
            </p>
            <p className="text-sm text-amber-200">
              খাঁটি এবং প্রাকৃতিক খাবার পণ্যের নির্ভরযোগ্য উৎস।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/products" className="text-amber-100 hover:text-white transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-amber-100 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-amber-100 hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-amber-100 hover:text-white transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <a
                href="https://wa.me/8801703344341"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-amber-100 hover:text-white transition group"
              >
                <FiMessageCircle size={20} className="group-hover:text-green-400" />
                <span>WhatsApp: 01703344341</span>
              </a>
              <a
                href="tel:01703344341"
                className="flex items-center gap-3 text-amber-100 hover:text-white transition"
              >
                <FiPhone size={20} />
                <span>Phone: 01703344341</span>
              </a>
              <a
                href="https://www.facebook.com/share/1ArpSoipiT/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-amber-100 hover:text-white transition group"
              >
                <FiFacebook size={20} className="group-hover:text-blue-400" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-amber-700/50 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <p className="text-amber-100 text-center md:text-left">
              © 2026 মজাদার - Mojadar. All rights reserved.
            </p>
            <div className="flex justify-center md:justify-end gap-6">
              <Link to="/privacy" className="text-amber-100 hover:text-white text-sm transition">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-amber-100 hover:text-white text-sm transition">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
