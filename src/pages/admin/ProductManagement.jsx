import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, editProduct, removeProduct } from '../../redux/productsSlice';
import { toast } from 'react-toastify';

const ProductManagement = () => {
  const dispatch = useDispatch();
  const { items: products, loading } = useSelector((state) => state.products);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const totalProducts = products.length;
  const totalCategories = [...new Set(products.map(p => p.category))].length;
  const avgPrice = products.length > 0 
    ? (products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(0)
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const productData = {
      ...formData,
      price: Number(formData.price),
    };

    if (editingProduct) {
      await dispatch(editProduct({ id: editingProduct.id, product: productData }));
      toast.success('Product updated successfully!');
    } else {
      await dispatch(createProduct(productData));
      toast.success('Product added successfully!');
    }

    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', category: '', description: '' });
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      await dispatch(removeProduct(id));
      toast.success('Product deleted successfully!');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description || '',
    });
    setIsModalOpen(true);
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Burger': return '🍔';
      case 'Sides': return '🍟';
      case 'Beverages': return '🥤';
      case 'Snacks': return '🍗';
      case 'Wrap': return '🌯';
      default: return '🍽️';
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'Burger': return 'bg-orange-100 text-orange-700';
      case 'Sides': return 'bg-yellow-100 text-yellow-700';
      case 'Beverages': return 'bg-blue-100 text-blue-700';
      case 'Snacks': return 'bg-red-100 text-red-700';
      case 'Wrap': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-4xl">🍔</span>
          Product Management
        </h2>
        <p className="text-gray-500">Manage your menu items, prices, and categories</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Total Products</p>
              <p className="text-3xl font-bold mt-1">{totalProducts}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              📦
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm">Categories</p>
              <p className="text-3xl font-bold mt-1">{totalCategories}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              🏷️
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Avg. Price</p>
              <p className="text-3xl font-bold mt-1">Rs. {avgPrice}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              💰
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">In Stock</p>
              <p className="text-3xl font-bold mt-1">{totalProducts}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              ✅
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search products by name or description..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border-2 border-gray-200 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] transition-all"
              />
            </div>
          </div>
          <div className="md:w-64">
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">📂</span>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border-2 border-gray-200 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] transition-all appearance-none bg-white"
              >
                <option value="all">All Categories</option>
                <option value="Burger">🍔 Burgers</option>
                <option value="Sides">🍟 Sides</option>
                <option value="Beverages">🥤 Beverages</option>
                <option value="Snacks">🍗 Snacks</option>
                <option value="Wrap">🌯 Wraps</option>
              </select>
              <span className="absolute right-3 top-3 text-gray-400">▼</span>
            </div>
          </div>
          <button
            onClick={() => {
              setEditingProduct(null);
              setFormData({ name: '', price: '', category: '', description: '' });
              setIsModalOpen(true);
            }}
            className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            Add Product
          </button>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-500">
          Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#07a8a0]"></div>
          <p className="mt-4 text-gray-500">Loading products...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Product Image Area */}
                <div className="h-32 bg-gradient-to-r from-[#07a8a0]/10 to-[#05968f]/10 flex items-center justify-center relative">
                  <span className="text-6xl">{getCategoryIcon(product.category)}</span>
                  <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-semibold ${getCategoryColor(product.category)}`}>
                    {product.category}
                  </div>
                </div>
                
                {/* Product Details */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description || 'No description available'}</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className="text-2xl font-bold text-[#07a8a0]">Rs. {product.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">🍽️</div>
              <p className="text-gray-500 font-medium">No products found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search or add a new product</p>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setFormData({ name: '', price: '', category: '', description: '' });
                  setIsModalOpen(true);
                }}
                className="mt-4 bg-[#07a8a0] text-white px-4 py-2 rounded-lg hover:bg-[#05968f] transition-colors"
              >
                + Add Product
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
              >
                ← Previous
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-lg transition-all ${
                    currentPage === i + 1
                      ? 'bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {/* Modal for Add/Edit Product */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-800">
                {editingProduct ? '✏️ Edit Product' : '➕ Add New Product'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Zinger Burger"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all bg-white"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Burger">🍔 Burger</option>
                  <option value="Sides">🍟 Sides</option>
                  <option value="Beverages">🥤 Beverages</option>
                  <option value="Snacks">🍗 Snacks</option>
                  <option value="Wrap">🌯 Wrap</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price (Rs.) *
                </label>
                <input
                  type="number"
                  placeholder="e.g., 450"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  placeholder="Describe your product..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all resize-none"
                  rows="3"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;