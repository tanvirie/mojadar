import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: '📦 Orders', icon: '📦' },
    { id: 'products', label: '🍯 Products', icon: '🍯' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Tabs */}
      <div className="flex gap-4 mb-8 flex-wrap">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-3 rounded-lg font-bold text-lg transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-amber-900 shadow-lg'
                : 'bg-white/10 text-amber-50 hover:bg-white/20'
            }`}
          >
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'orders' && <AdminOrders />}
        {activeTab === 'products' && <AdminProducts />}
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
