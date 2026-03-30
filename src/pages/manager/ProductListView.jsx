import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const ProductListView = ({ products }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { items: offers } = useSelector((state) => state.offers);
  const currentOffer = offers.length > 0 ? offers[0] : null;

  const categories = ['all', 'Burger', 'Sides', 'Beverages'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDiscountedPrice = (price) => {
    if (currentOffer) {
      return price - (price * currentOffer.discount / 100);
    }
    return price;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Product Catalog</h2>
        {currentOffer && (
          <div className="bg-red-500 text-white px-4 py-2 rounded-lg">
            🎉 {currentOffer.discount}% OFF on all items!
          </div>
        )}
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-4 flex-wrap">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border rounded-lg p-2"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border rounded-lg p-2"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.description}</p>
              <p className="text-sm text-gray-500 mb-2">Category: {product.category}</p>
              <div className="flex items-center gap-2">
                {currentOffer ? (
                  <>
                    <span className="text-2xl font-bold text-green-600">
                      Rs. {getDiscountedPrice(product.price)}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      Rs. {product.price}
                    </span>
                    <span className="text-sm text-red-500">
                      -{currentOffer.discount}%
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-green-600">
                    Rs. {product.price}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No products found
        </div>
      )}
    </div>
  );
};

export default ProductListView;