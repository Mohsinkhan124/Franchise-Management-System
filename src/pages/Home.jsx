import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import auth from '../Config/firebase';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/productsSlice';
import { fetchBranches } from '../redux/branchesSlice';
import { fetchOffers } from '../redux/offersSlice';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('menu');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // ✅ Safety: Default values if Redux state is undefined
  const { items: products, loading: productsLoading } = useSelector((state) => state.products || { items: [], loading: false });
  const { items: branches } = useSelector((state) => state.branches || { items: [] });
  const { items: offers } = useSelector((state) => state.offers || { items: [] });
  
  const currentUser = localStorage.getItem('currentUser');
  const userData = currentUser ? JSON.parse(currentUser) : null;
  
  // ✅ Safety: Check if offers exists before using .length
  const currentOffer = offers && offers.length > 0 ? offers[0] : null;

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Ahmed Raza",
      location: "Lahore",
      rating: 5,
      comment: "Absolutely love the food! The Zinger Burger is the best I've ever had. Fast delivery and great service.",
      image: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
      id: 2,
      name: "Fatima Khan",
      location: "Karachi",
      rating: 5,
      comment: "Amazing experience! The staff is very friendly and the quality of food is outstanding. Highly recommended!",
      image: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
      id: 3,
      name: "Omar Sheikh",
      location: "Islamabad",
      rating: 4,
      comment: "Great taste and reasonable prices. The chicken wings are my favorite. Will order again!",
      image: "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
      id: 4,
      name: "Sana Tariq",
      location: "Rawalpindi",
      rating: 5,
      comment: "Best fast food chain in town! Their service is quick and the food is always fresh.",
      image: "https://randomuser.me/api/portraits/women/4.jpg"
    }
  ];

  // Categories for filter
  const categories = ['all', 'Burger', 'Sides', 'Beverages', 'Snacks', 'Wrap'];

  // ✅ Filter products with safety check
  const filteredProducts = products && Array.isArray(products) && products.length > 0 ? products.filter(product => {
    const matchesSearch = searchTerm === '' || 
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }) : [];

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchBranches());
    dispatch(fetchOffers());
  }, [dispatch]);

  const handleLogout = () => {
    signOut(auth).then(() => {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('Register');
      toast.success('Logged out successfully');
      navigate('/');
    });
  };

  const getDiscountedPrice = (price) => {
    if (currentOffer) {
      return price - (price * currentOffer.discount / 100);
    }
    return price;
  };

  const handleOrderNow = (product) => {
    navigate('/order', { state: { product } });
  };

  const handleWriteReview = () => {
    navigate('/review');
  };

  // Get user's orders from localStorage
  const userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 
              onClick={() => {
                setActiveTab('menu');
                setIsMobileMenuOpen(false);
              }} 
              className="text-2xl font-bold cursor-pointer"
              style={{ color: '#07a8a0' }}
            >
              🍔 Foodie Franchise
            </h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setActiveTab('menu')}
                className={`hover:text-[#07a8a0] transition-colors ${activeTab === 'menu' ? 'text-[#07a8a0] font-semibold' : 'text-gray-600'}`}
              >
                Menu
              </button>
              <button 
                onClick={() => setActiveTab('orders')}
                className={`hover:text-[#07a8a0] transition-colors ${activeTab === 'orders' ? 'text-[#07a8a0] font-semibold' : 'text-gray-600'}`}
              >
                My Orders
              </button>
              <button 
                onClick={handleWriteReview}
                className="hover:text-[#07a8a0] transition-colors text-gray-600"
              >
                Write Review
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#07a8a0] flex items-center justify-center text-white font-bold">
                  {userData?.name?.charAt(0) || 'U'}
                </div>
                <span className="text-gray-700">{userData?.name || userData?.email?.split('@')[0] || 'User'}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-col space-y-3">
                <button 
                  onClick={() => {
                    setActiveTab('menu');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-left ${activeTab === 'menu' ? 'bg-[#07a8a0]/10 text-[#07a8a0] font-semibold' : 'text-gray-600'}`}
                >
                  🍔 Menu
                </button>
                <button 
                  onClick={() => {
                    setActiveTab('orders');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-left ${activeTab === 'orders' ? 'bg-[#07a8a0]/10 text-[#07a8a0] font-semibold' : 'text-gray-600'}`}
                >
                  📦 My Orders
                </button>
                <button 
                  onClick={() => {
                    handleWriteReview();
                    setIsMobileMenuOpen(false);
                  }}
                  className="py-2 px-3 rounded-lg text-left text-gray-600"
                >
                  ✍️ Write Review
                </button>
                <div className="flex items-center gap-3 py-2 px-3 border-t border-gray-100 pt-3">
                  <div className="w-8 h-8 rounded-full bg-[#07a8a0] flex items-center justify-center text-white font-bold">
                    {userData?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-gray-700">{userData?.name || userData?.email?.split('@')[0] || 'User'}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with Offer */}
      {currentOffer && (
        <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white py-4">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xl font-bold animate-pulse">
              🎉 {currentOffer.name} - {currentOffer.discount}% OFF on all items! 🎉
            </p>
            <p className="text-sm opacity-90">Valid until: {currentOffer.validUntil || 'Limited time offer'}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'menu' && (
          <>
            {/* Search and Filter Bar */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search delicious food..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-3 pl-10 focus:outline-none focus:border-[#07a8a0]"
                    />
                    <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                  </div>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                        selectedCategory === cat 
                          ? 'bg-[#07a8a0] text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat === 'all' ? 'All Items' : cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {productsLoading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#07a8a0]"></div>
                <p className="mt-4 text-gray-500">Loading delicious items...</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
                  <h2 className="text-3xl font-bold text-gray-800">Our Special Menu</h2>
                  <p className="text-gray-500">{filteredProducts.length} items found</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="relative">
                        <div 
                          className="h-48 flex items-center justify-center relative bg-cover bg-center"
                          style={{
                            backgroundImage: `url(${
                              product.category === 'Burger' ? 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400' :
                              product.category === 'Sides' ? 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400' :
                              product.category === 'Beverages' ? 'https://images.pexels.com/photos/3226254/pexels-photo-3226254.jpeg?auto=compress&cs=tinysrgb&w=400' :
                              'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400'
                            })`,
                            backgroundColor: '#f0f0f0'
                          }}
                        >
                          <div className="absolute inset-0 bg-black/30"></div>
                        </div>
                        {currentOffer && (
                          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-bold z-10">
                            {currentOffer.discount}% OFF
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {product.category}
                          </span>
                        </div>
                        <p className="text-gray-500 text-sm mb-3">{product.description}</p>
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            {currentOffer ? (
                              <>
                                <span className="text-2xl font-bold text-[#07a8a0]">
                                  Rs. {getDiscountedPrice(product.price)}
                                </span>
                                <span className="text-sm text-gray-400 line-through ml-2">
                                  Rs. {product.price}
                                </span>
                              </>
                            ) : (
                              <span className="text-2xl font-bold text-[#07a8a0]">
                                Rs. {product.price}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => handleOrderNow(product)}
                            className="bg-[#07a8a0] text-white px-5 py-2 rounded-lg hover:bg-[#05968f] transition-colors"
                          >
                            Order Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {filteredProducts.length === 0 && !productsLoading && (
                  <div className="text-center py-20 bg-white rounded-xl shadow-md">
                    <div className="text-6xl mb-4">🍽️</div>
                    <h3 className="text-2xl font-semibold text-gray-700 mb-2">No items found</h3>
                    <p className="text-gray-500">Try searching for something else</p>
                  </div>
                )}
              </>
            )}

            {/* Testimonials Section */}
            <section className="py-16 mt-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">What Our Customers Say</h2>
                <p className="text-gray-500">Over 10,000+ happy customers</p>
                <div className="w-20 h-1 bg-[#07a8a0] mx-auto mt-4 rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="flex items-center gap-3 mb-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#07a8a0]"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/56'; }}
                      />
                      <div>
                        <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">{testimonial.location}</p>
                      </div>
                    </div>
                    <div className="flex mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-xl ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                      ))}
                    </div>
                    <p className="text-gray-600 italic">"{testimonial.comment}"</p>
                    <div className="mt-4 flex justify-end">
                      <span className="text-[#07a8a0] text-2xl">,,</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white rounded-xl shadow-sm my-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#07a8a0]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🚚</span>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Free Delivery</h4>
                  <p className="text-sm text-gray-500">On orders above Rs. 1000</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#07a8a0]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">⭐</span>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Quality Food</h4>
                  <p className="text-sm text-gray-500">100% fresh ingredients</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#07a8a0]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">💳</span>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Easy Payment</h4>
                  <p className="text-sm text-gray-500">Cash on delivery available</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#07a8a0]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🕐</span>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Fast Delivery</h4>
                  <p className="text-sm text-gray-500">30-40 min delivery time</p>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 rounded-xl my-8" style={{ background: 'linear-gradient(135deg, #07a8a0 0%, #05968f 100%)' }}>
              <div className="text-center px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to Order?</h2>
                <p className="text-white/90 mb-6">Get your favorite food delivered right to your doorstep</p>
                <button 
                  onClick={() => setActiveTab('menu')}
                  className="bg-white text-[#07a8a0] px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Order Now
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-xl shadow-md p-4 md:p-8">
            {userOrders.length > 0 ? (
              <>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">My Orders</h2>
                <div className="space-y-4">
                  {userOrders.map((order, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                        <div>
                          <p className="font-semibold text-gray-800">Order #{order.id}</p>
                          <p className="text-sm text-gray-500">{order.orderDate}</p>
                          <p className="text-sm text-gray-600 mt-1">{order.branchName}</p>
                          <p className="text-sm text-gray-600">{order.products.length} items</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                            'bg-blue-100 text-blue-600'
                          }`}>
                            {order.status}
                          </span>
                          <p className="text-xl font-bold text-[#07a8a0] mt-2">Rs. {order.totalAmount}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <h2 className="text-2xl font-bold text-gray-700 mb-2">No Orders Yet</h2>
                <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet</p>
                <button 
                  onClick={() => setActiveTab('menu')}
                  className="bg-[#07a8a0] text-white px-6 py-3 rounded-lg hover:bg-[#05968f] transition-colors"
                >
                  Browse Menu
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#07a8a0' }}>Foodie Franchise</h3>
              <p className="text-gray-400 text-sm">Serving delicious food since 2020</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => setActiveTab('menu')} className="hover:text-[#07a8a0]">Menu</button></li>
                <li><button onClick={handleWriteReview} className="hover:text-[#07a8a0]">Write Review</button></li>
                <li><button className="hover:text-[#07a8a0]">Contact Us</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contact Info</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📞 +92 300 1234567</li>
                <li>✉️ info@foodie.com</li>
                <li>📍 All major cities</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3">
                <span className="text-2xl cursor-pointer hover:text-[#07a8a0]">📘</span>
                <span className="text-2xl cursor-pointer hover:text-[#07a8a0]">📷</span>
                <span className="text-2xl cursor-pointer hover:text-[#07a8a0]">🐦</span>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
            <p>&copy; 2024 Foodie Franchise. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;