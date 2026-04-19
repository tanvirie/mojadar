import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-yellow-50 pt-20 pb-32 px-4">
      {/* Animated background elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        className="absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ float: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 right-20 w-72 h-72 bg-amber-300 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ float: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-yellow-200 rounded-full blur-3xl"
        />
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="text-sm font-bold text-amber-600 bg-amber-100 px-4 py-2 rounded-full">
                🍯 খাঁটি | এবং বিশুদ্ধ
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-bold mb-6 text-amber-900"
            >
              মজাদার
              <br />
              <span className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 bg-clip-text text-transparent">
                Mojadar
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-amber-800 mb-4 leading-relaxed"
            >
              "Purity You Can Trust. Taste You'll Remember."
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-amber-700 mb-8 italic"
            >
              খাঁটি নিয়ে প্রশ্ন? মনে রাখবেন মজাদার এ বিশুদ্ধতার প্রশ্নে এক বিন্দুও ছাড় নেই।
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4 flex-wrap"
            >
              <Link
                to="/products"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:shadow-lg hover:shadow-amber-500/50 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition transform hover:scale-105"
              >
                Order Pure Honey Now
                <FiArrowRight />
              </Link>

              <button className="border-2 border-amber-600 text-amber-900 px-8 py-4 rounded-full font-bold hover:bg-amber-50 transition">
                Learn More
              </button>
            </motion.div>

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 p-4 bg-white/60 backdrop-blur border border-amber-200 rounded-2xl inline-block"
            >
              <p className="font-bold text-amber-900">✓ 100% Natural & Pure</p>
              <p className="font-bold text-amber-900">✓ ১০০% প্রাকৃতিক ও খাঁটি</p>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative h-96 md:h-full flex items-center justify-center"
          >
            {/* Honey Jar Visual */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative"
            >
              <div className="w-48 h-64 mx-auto relative">
                {/* Glass jar glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-yellow-100 rounded-b-3xl rounded-t-2xl blur-2xl opacity-60"></div>

                {/* Main jar */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400 rounded-b-3xl rounded-t-2xl shadow-2xl border-4 border-amber-200/50">
                  {/* Honey liquid effect */}
                  <div className="absolute inset-4 bg-gradient-to-t from-amber-700 via-amber-600 to-transparent rounded-b-2xl rounded-t-lg opacity-70"></div>
                  {/* Shine effect */}
                  <div className="absolute top-4 left-4 w-12 h-20 bg-white/20 rounded-full blur-xl"></div>
                </div>

                {/* Drip effect */}
                <motion.div
                  animate={{ y: [30, 60] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute top-96 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-amber-600 rounded-full blur-sm opacity-70"
                ></motion.div>
              </div>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-10 right-10 bg-white rounded-full p-4 shadow-lg"
            >
              <p className="font-bold text-amber-900 text-center">লিচু<br/>ফুলের<br/>মধু</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-10 left-10 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full p-4 shadow-lg"
            >
              <p className="font-bold text-amber-900 text-center text-sm">Mustard<br/>Flower<br/>Honey</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
