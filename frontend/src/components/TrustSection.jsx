import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const TrustSection = () => {
  const features = [
    {
      title: 'খাঁটি পণ্য',
      description: '100% Natural & Pure - কোনো কৃত্রিম উপাদান নেই',
      emoji: '✓'
    },
    {
      title: 'তাজা এবং সতেজ',
      description: 'Directly sourced from trusted farmers',
      emoji: '🌾'
    },
    {
      title: 'দ্রুত ডেলিভারি',
      description: 'Within 24-48 hours depending on location',
      emoji: '🚚'
    },
    {
      title: 'নিরাপদ পেমেন্ট',
      description: 'Easy bKash payment system',
      emoji: '🔒'
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Why Choose মজাদার?
          </h2>
          <p className="text-amber-700 text-lg">
            আমরা বিশ্বাস করি বিশুদ্ধতার সাথে কোনো আপস নেই
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="text-5xl mb-4">{feature.emoji}</div>
              <h3 className="text-xl font-bold text-amber-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-amber-700">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-amber-100 to-yellow-100 rounded-3xl p-8 border-2 border-amber-300">
            <h3 className="text-2xl font-bold text-amber-900 mb-2">
              ✓ 100% Natural & Pure
            </h3>
            <h3 className="text-2xl font-bold text-amber-900">
              ✓ ১০০% প্রাকৃতিক ও খাঁটি
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;
