import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import AdminDashboard from './AdminDashboard';
import AdminLogin from './AdminLogin';

const AdminPanel = () => {
  const navigate = useNavigate();
  const admin = useAuthStore((state) => state.admin);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  if (!admin) {
    return <AdminLogin />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-amber-900 via-amber-800 to-yellow-900"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-800 to-amber-900 border-b-4 border-amber-600 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-amber-50">
              মজাদার Admin Panel
            </h1>
            <p className="text-amber-100">Welcome, {admin.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard */}
      <AdminDashboard />
    </motion.div>
  );
};

export default AdminPanel;
