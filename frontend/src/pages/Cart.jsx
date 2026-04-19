import React from 'react';
import { motion } from 'framer-motion';
import { FiX, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store';

const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-amber-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-amber-900 mb-8"
        >
          Shopping Cart
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cart.length > 0 ? (
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl p-4 md:p-6 flex gap-4 shadow-lg hover:shadow-xl transition"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-gradient-to-b from-amber-100 to-yellow-50 rounded-lg overflow-hidden flex items-center justify-center">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-4xl">🍯</span>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-amber-900">
                        {item.nameBangla}
                      </h3>
                      <p className="text-amber-600 text-sm">{item.category}</p>
                      <p className="text-amber-700 font-semibold mt-2">
                        Weight: {item.weight}
                      </p>

                      {/* Quantity & Price */}
                      <div className="flex justify-between items-end mt-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item._id, item.quantity - 1)
                            }
                            className="px-2 py-1 bg-amber-100 text-amber-900 rounded hover:bg-amber-200"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(item._id, parseInt(e.target.value) || 1)
                            }
                            className="w-12 text-center border border-amber-200 rounded px-2 py-1"
                          />
                          <button
                            onClick={() =>
                              updateQuantity(item._id, item.quantity + 1)
                            }
                            className="px-2 py-1 bg-amber-100 text-amber-900 rounded hover:bg-amber-200"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-amber-700">
                            ৳{(item.price * item.quantity).toLocaleString()}
                          </p>
                          <p className="text-sm text-amber-600">
                            ৳{item.price} each
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                    >
                      <FiX size={24} />
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-xl p-12 text-center shadow-lg"
              >
                <p className="text-2xl text-amber-600 font-semibold mb-4">
                  Your cart is empty
                </p>
                <p className="text-amber-700 mb-6">
                  Add some delicious products to get started!
                </p>
                <Link
                  to="/products"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-bold hover:shadow-lg transition"
                >
                  Continue Shopping
                </Link>
              </motion.div>
            )}
          </div>

          {/* Cart Summary */}
          {cart.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-amber-100 to-yellow-50 rounded-xl p-6 shadow-lg h-fit sticky top-24"
            >
              <h2 className="text-2xl font-bold text-amber-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-amber-200">
                <div className="flex justify-between text-amber-700">
                  <span>Subtotal:</span>
                  <span>৳{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-amber-700">
                  <span>Shipping:</span>
                  <span>TBD</span>
                </div>
              </div>

              <div className="flex justify-between mb-8">
                <span className="text-xl font-bold text-amber-900">Total:</span>
                <span className="text-2xl font-bold text-amber-700">
                  ৳{totalPrice.toLocaleString()}
                </span>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:shadow-lg text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition"
              >
                Proceed to Checkout
                <FiArrowRight />
              </Link>

              <Link
                to="/products"
                className="w-full mt-4 border-2 border-amber-400 text-amber-900 py-3 rounded-lg font-bold text-center hover:bg-amber-50 transition"
              >
                Continue Shopping
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
