import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { productService } from '../services';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productService.getFeaturedProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 font-bold text-sm">🍯 OUR HERO</span>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mt-2 mb-4">
            Premium Honey Collection
          </h2>
          <p className="text-amber-700 text-lg max-w-2xl mx-auto">
            আমাদের প্রিমিয়াম মধু সংগ্রহ প্রকৃতির খাঁটি উপহার
          </p>
        </motion.div>

        {/* Featured Honey Products */}
        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-gradient-to-b from-amber-100 to-yellow-50 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, index) => (
              <ProductCard key={index} product={product} index={index} />
            ))}
          </div>
        )}

        {/* All Products Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/products"
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:shadow-lg hover:shadow-amber-500/50 text-white rounded-full font-bold transition transform hover:scale-105"
          >
            View All Products →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
