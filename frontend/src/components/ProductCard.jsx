import React from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import { useCartStore } from '../store';

const ProductCard = ({ product, index }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-gradient-to-br from-white to-amber-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-b from-amber-100 to-yellow-50">
        {product.image ? (
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-2">🍯</div>
              <p className="text-amber-600 font-semibold">{product.category}</p>
            </div>
          </div>
        )}
        
        {/* Glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-amber-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-amber-900">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Name */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-amber-900 group-hover:text-amber-700 transition">
            {product.nameBangla}
          </h3>
          {product.nameEnglish && (
            <p className="text-sm text-amber-600">{product.nameEnglish}</p>
          )}
        </div>

        {/* Description */}
        {product.description && (
          <p className="text-sm text-amber-700 mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Weight & Price */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs text-amber-600 font-semibold">Weight:</p>
            <p className="text-lg font-bold text-amber-900">{product.weight}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-amber-600 font-semibold">Price:</p>
            <p className="text-2xl font-bold text-amber-700">৳{product.price}</p>
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all"
        >
          <FiShoppingCart size={18} />
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
