import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  admin: null,
  token: localStorage.getItem('adminToken') || null,
  isLoading: false,
  error: null,

  setAdmin: (admin) => set({ admin }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('adminToken', token);
    } else {
      localStorage.removeItem('adminToken');
    }
    set({ token });
  },
  logout: () => {
    localStorage.removeItem('adminToken');
    set({ admin: null, token: null });
  },
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error })
}));

export const useCartStore = create((set, get) => ({
  cart: [],
  addToCart: (product) => {
    const { cart } = get();
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      set({
        cart: cart.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      });
    } else {
      set({ cart: [...cart, { ...product, quantity: 1 }] });
    }
  },
  removeFromCart: (productId) => {
    const { cart } = get();
    set({ cart: cart.filter(item => item._id !== productId) });
  },
  updateQuantity: (productId, quantity) => {
    const { cart } = get();
    if (quantity <= 0) {
      set({ cart: cart.filter(item => item._id !== productId) });
    } else {
      set({
        cart: cart.map(item =>
          item._id === productId ? { ...item, quantity } : item
        )
      });
    }
  },
  clearCart: () => set({ cart: [] })
}));
