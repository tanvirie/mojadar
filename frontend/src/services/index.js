import api from './api';

export const productService = {
  getAllProducts: () => api.get('/products'),
  getFeaturedProducts: () => api.get('/products/featured'),
  getProductsByCategory: (category) => api.get(`/products/category/${category}`),
  getProduct: (id) => api.get(`/products/${id}`),
  createProduct: (formData) => api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateProduct: (id, formData) => api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteProduct: (id) => api.delete(`/products/${id}`)
};

export const orderService = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrder: (id) => api.get(`/orders/${id}`),
  getAllOrders: () => api.get('/orders'),
  getOrdersByStatus: (status) => api.get(`/orders/status/${status}`),
  updateOrderStatus: (id, status, notes) => 
    api.put(`/orders/${id}/status`, { status, adminNotes: notes }),
  getOrderStats: () => api.get('/orders/admin/stats')
};

export const adminService = {
  setup: (email, password) => api.post('/admin/setup', { email, password }),
  login: (email, password) => api.post('/admin/login', { email, password }),
  verifyToken: () => api.get('/admin/verify')
};
