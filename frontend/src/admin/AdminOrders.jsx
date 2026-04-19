import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiClock } from 'react-icons/fi';
import { orderService } from '../services';
import toast from 'react-hot-toast';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState('PENDING');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, [filter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getOrdersByStatus(filter);
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await orderService.getOrderStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats');
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus, '');
      toast.success('Order updated!');
      fetchOrders();
      fetchStats();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  const statCards = [
    { label: 'Total Orders', value: stats.totalOrders, color: 'from-blue-500' },
    { label: 'Pending', value: stats.pendingOrders, color: 'from-yellow-500' },
    { label: 'Verifying', value: stats.verifyingOrders, color: 'from-orange-500' },
    { label: 'Confirmed', value: stats.confirmedOrders, color: 'from-green-500' }
  ];

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${stat.color} to-transparent rounded-lg p-6 text-white`}
          >
            <p className="text-sm font-semibold opacity-80">{stat.label}</p>
            <p className="text-4xl font-bold mt-2">{stat.value || 0}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-4 flex-wrap">
        {['PENDING', 'VERIFYING', 'CONFIRMED'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-6 py-2 rounded-lg font-bold transition ${
              filter === status
                ? 'bg-white text-amber-900'
                : 'bg-white/20 text-amber-50 hover:bg-white/30'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-amber-50">Loading orders...</p>
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/10 backdrop-blur rounded-lg p-4 md:p-6"
            >
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-amber-100 text-sm">Customer</p>
                  <p className="font-bold text-amber-50">{order.customerName}</p>
                  <p className="text-amber-200 text-sm">{order.phone}</p>
                </div>
                <div>
                  <p className="text-amber-100 text-sm">Address</p>
                  <p className="text-amber-50 text-sm">{order.address}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-4 pb-4 border-b border-white/10">
                <div>
                  <p className="text-amber-100 text-sm">Product</p>
                  <p className="font-bold text-amber-50">{order.productName}</p>
                  <p className="text-amber-200 text-sm">Qty: {order.quantity}</p>
                </div>
                <div>
                  <p className="text-amber-100 text-sm">Price</p>
                  <p className="font-bold text-amber-50">৳{order.totalPrice}</p>
                  <p className="text-amber-200 text-sm">
                    Transaction: {order.transactionId}
                  </p>
                </div>
                <div>
                  <p className="text-amber-100 text-sm">Delivery</p>
                  <p className="font-bold text-amber-50">
                    ৳{order.deliveryCharge}
                  </p>
                  <p className="text-amber-200 text-sm">
                    {order.estimatedDeliveryTime}
                  </p>
                </div>
              </div>

              {/* Status Update */}
              <div className="flex gap-2 flex-wrap">
                <select
                  value={order.status}
                  onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                  className="px-4 py-2 border border-amber-300 rounded-lg font-bold text-amber-900"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="VERIFYING">VERIFYING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                </select>

                <span
                  className={`px-4 py-2 rounded-lg font-bold text-white ${
                    order.status === 'PENDING'
                      ? 'bg-yellow-500/50'
                      : order.status === 'VERIFYING'
                      ? 'bg-orange-500/50'
                      : 'bg-green-500/50'
                  }`}
                >
                  {order.status}
                </span>

                <span className="text-amber-200 text-sm py-2">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-amber-50 text-lg">No orders in this status</p>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
