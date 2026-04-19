import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import { adminService } from '../services';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const navigate = useNavigate();
  const setAdmin = useAuthStore((state) => state.setAdmin);
  const setToken = useAuthStore((state) => state.setToken);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSetupMode, setIsSetupMode] = useState(false);

  const handleSetup = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await adminService.setup(email, password);
      toast.success('Admin account created! Please login');
      setIsSetupMode(false);
      setEmail('');
      setPassword('');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Setup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await adminService.login(email, password);
      setToken(response.data.token);
      setAdmin(response.data.admin);
      toast.success('Login successful!');
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-amber-900 via-amber-800 to-yellow-900 flex items-center justify-center px-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">
            মজাদার
          </h1>
          <p className="text-amber-600 font-semibold">Admin Panel</p>
        </div>

        <form onSubmit={isSetupMode ? handleSetup : handleLogin} className="space-y-4">
          <div>
            <label className="block text-amber-900 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mojadar.com"
              className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:outline-none focus:border-amber-600"
              required
            />
          </div>

          <div>
            <label className="block text-amber-900 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:outline-none focus:border-amber-600"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:shadow-lg text-white py-3 rounded-lg font-bold transition disabled:opacity-50"
          >
            {loading ? 'Processing...' : isSetupMode ? 'Create Admin' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsSetupMode(!isSetupMode)}
            className="text-amber-600 hover:text-amber-700 font-semibold"
          >
            {isSetupMode ? 'Back to Login' : 'First time? Setup Admin'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminLogin;
