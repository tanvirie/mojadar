import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store';
import { adminService } from './services';

// Public Components
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

// Admin Pages
import AdminLogin from './admin/AdminLogin';
import AdminPanel from './admin/AdminPanel';

// Protected Route
const ProtectedRoute = ({ element }) => {
  const token = useAuthStore((state) => state.token);
  const admin = useAuthStore((state) => state.admin);

  if (!token || !admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return element;
};

function App() {
  const token = useAuthStore((state) => state.token);
  const setAdmin = useAuthStore((state) => state.setAdmin);

  // Verify token on mount
  useEffect(() => {
    if (token) {
      adminService
        .verifyToken()
        .then((response) => setAdmin(response.data.admin))
        .catch(() => {
          // Token invalid, clear it
          useAuthStore.setState({ token: null, admin: null });
          localStorage.removeItem('adminToken');
        });
    }
  }, [token, setAdmin]);

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      
      {/* Admin Routes (no navigation) */}
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={<ProtectedRoute element={<AdminPanel />} />}
        />
      </Routes>

      {/* Public Routes (with navigation) */}
      <Routes>
        <Route
          path="/*"
          element={
            <>
              <Navigation cartCount={0} />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
