import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { productService } from '../services';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [image, setImage] = useState(null);
  const [aiSuggestion, setAiSuggestion] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    nameBangla: '',
    nameEnglish: '',
    category: 'Honey',
    weight: '',
    price: '',
    description: ''
  });

  const categories = ['Honey', 'Gur', 'Dates', 'Fruits', 'Chia Seed', 'Honey Nuts', 'Seed Mix', 'Chui Jhal'];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productService.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      toast.error('Failed to fetch products');
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // AI suggestion will be generated on upload
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const uploadFormData = new FormData();
      uploadFormData.append('name', formData.name || formData.nameBangla);
      uploadFormData.append('nameBangla', formData.nameBangla);
      uploadFormData.append('nameEnglish', formData.nameEnglish);
      uploadFormData.append('category', formData.category);
      uploadFormData.append('weight', formData.weight);
      uploadFormData.append('price', formData.price);
      uploadFormData.append('description', formData.description);

      if (image) {
        uploadFormData.append('image', image);
      }

      if (editingId) {
        await productService.updateProduct(editingId, uploadFormData);
        toast.success('Product updated!');
      } else {
        const response = await productService.createProduct(uploadFormData);
        if (response.data.aiSuggestion) {
          setAiSuggestion(response.data.aiSuggestion);
          toast.success(
            `AI Suggested: ${response.data.aiSuggestion.category}`
          );
        }
        toast.success('Product created!');
      }

      resetForm();
      fetchProducts();
      setShowForm(false);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await productService.deleteProduct(id);
        toast.success('Product deleted');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      nameBangla: '',
      nameEnglish: '',
      category: 'Honey',
      weight: '',
      price: '',
      description: ''
    });
    setImage(null);
    setEditingId(null);
    setAiSuggestion(null);
  };

  return (
    <div className="space-y-6">
      {/* Add Product Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => {
          setShowForm(!showForm);
          resetForm();
        }}
        className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:shadow-lg text-white rounded-lg font-bold flex items-center gap-2 transition"
      >
        <FiUpload /> {showForm ? 'Cancel' : 'Add New Product'}
      </motion.button>

      {/* Add Product Form */}
      {showForm && (
        <motion.form
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-white/10 rounded-xl p-6 backdrop-blur"
        >
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Product Name (EN)"
              value={formData.nameEnglish}
              onChange={(e) =>
                setFormData({...formData, nameEnglish: e.target.value})
              }
              className="px-4 py-2 border border-amber-200 rounded-lg bg-white"
            />
            <input
              type="text"
              placeholder="পণ্যের নাম (BN)"
              value={formData.nameBangla}
              onChange={(e) =>
                setFormData({...formData, nameBangla: e.target.value})
              }
              className="px-4 py-2 border border-amber-200 rounded-lg bg-white"
              required
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({...formData, category: e.target.value})
              }
              className="px-4 py-2 border border-amber-200 rounded-lg bg-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Weight (e.g., 250g)"
              value={formData.weight}
              onChange={(e) =>
                setFormData({...formData, weight: e.target.value})
              }
              className="px-4 py-2 border border-amber-200 rounded-lg bg-white"
              required
            />

            <input
              type="number"
              placeholder="Price (৳)"
              value={formData.price}
              onChange={(e) =>
                setFormData({...formData, price: e.target.value})
              }
              className="px-4 py-2 border border-amber-200 rounded-lg bg-white"
              required
            />
          </div>

          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({...formData, description: e.target.value})
            }
            rows="3"
            className="w-full px-4 py-2 border border-amber-200 rounded-lg bg-white mb-4"
          ></textarea>

          <div className="mb-4">
            <label className="block text-amber-50 font-bold mb-2">
              Upload Product Image (AI will analyze):
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2 border border-amber-200 rounded-lg bg-white"
            />
            {aiSuggestion && (
              <div className="mt-2 p-3 bg-blue-500/20 border border-blue-400 rounded text-amber-50">
                <p className="font-bold">AI Suggestion: {aiSuggestion.category}</p>
                <p className="text-sm">Confidence: {(aiSuggestion.confidence * 100).toFixed(0)}%</p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
          </button>
        </motion.form>
      )}

      {/* Products List */}
      <div className="grid gap-4">
        {products.map((product, index) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white/10 backdrop-blur rounded-lg p-4 flex justify-between items-center"
          >
            <div className="flex-grow">
              <p className="font-bold text-amber-50 text-lg">
                {product.nameBangla}
              </p>
              <p className="text-amber-100 text-sm">
                {product.category} • {product.weight} • ৳{product.price}
              </p>
              {product.aiSuggestion && (
                <p className="text-xs text-blue-300 mt-1">
                  AI: {product.aiSuggestion.category}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setFormData({
                    name: product.name,
                    nameBangla: product.nameBangla,
                    nameEnglish: product.nameEnglish,
                    category: product.category,
                    weight: product.weight,
                    price: product.price,
                    description: product.description
                  });
                  setEditingId(product._id);
                  setShowForm(true);
                }}
                className="p-2 bg-blue-500/30 hover:bg-blue-500/50 rounded text-blue-200"
              >
                <FiEdit2 />
              </button>
              <button
                onClick={() => handleDelete(product._id)}
                className="p-2 bg-red-500/30 hover:bg-red-500/50 rounded text-red-200"
              >
                <FiTrash2 />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
