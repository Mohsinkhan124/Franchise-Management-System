import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { fetchBranches } from '../redux/branchesSlice';
import { fetchOffers } from '../redux/offersSlice';
import { addOrder } from '../services/api';

const OrderPlacement = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const product = location.state?.product;
  
  // ✅ Safety: Default values
  const { items: branches, loading: branchesLoading } = useSelector((state) => state.branches || { items: [], loading: false });
  const { items: offers } = useSelector((state) => state.offers || { items: [] });
  const currentUser = localStorage.getItem('currentUser');
  const userData = currentUser ? JSON.parse(currentUser) : null;
  
  // ✅ Get current offer
  const currentOffer = offers && offers.length > 0 ? offers[0] : null;
  
  const [formData, setFormData] = useState({
    name: userData?.name || '',
    contact: '',
    email: userData?.email || '',
    branchId: '',
    quantity: 1,
    specialInstructions: ''
  });
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchOffers());
  }, [dispatch]);

  if (!product) {
    navigate('/home');
    return null;
  }

  // ✅ Calculate discounted price
  const getDiscountedPrice = (price) => {
    if (currentOffer) {
      return price - (price * currentOffer.discount / 100);
    }
    return price;
  };

  const discountedPrice = getDiscountedPrice(product.price);
  const totalAmount = discountedPrice * parseInt(formData.quantity || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted");
    
    // Validation
    if (!formData.branchId) {
      toast.error('Please select a branch 🏪');
      return;
    }
    
    if (!formData.name) {
      toast.error('Please enter your name');
      return;
    }
    
    if (!formData.contact) {
      toast.error('Please enter your contact number');
      return;
    }
    
    if (!formData.email) {
      toast.error('Please enter your email');
      return;
    }
    
    setLoading(true);
    
    try {
      const selectedBranch = branches.find(b => b.id === formData.branchId);
      
      const orderData = {
        userId: userData?.uid || 'guest',
        userName: formData.name,
        userEmail: formData.email,
        userContact: formData.contact,
        branchId: formData.branchId,
        branchName: selectedBranch?.name,
        products: [{
          productId: product.id,
          name: product.name,
          quantity: parseInt(formData.quantity),
          originalPrice: product.price,
          discountedPrice: discountedPrice,
          discount: currentOffer?.discount || 0
        }],
        totalAmount: totalAmount,
        status: 'pending',
        specialInstructions: formData.specialInstructions,
        orderDate: new Date().toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      };
      
      console.log("Order Data:", orderData);
      
      // ✅ Save to Firebase
      await addOrder(orderData);
      
      // ✅ Also save to localStorage for backup
      const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
      existingOrders.push({ ...orderData, id: Date.now() });
      localStorage.setItem('userOrders', JSON.stringify(existingOrders));
      
      console.log("Order saved to Firebase");
      
      // Success Toast
      toast.success('🎉 Order placed successfully!');
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/home');
      }, 2000);
      
    } catch (error) {
      console.error("Order error:", error);
      toast.error('Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  // Safe branches array
  const safeBranches = branches && Array.isArray(branches) ? branches : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <button
          onClick={() => navigate('/home')}
          className="group mb-6 flex items-center gap-2 text-[#07a8a0] hover:text-[#05968f] transition-colors"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Menu
        </button>

        {/* Offer Banner */}
        {currentOffer && (
          <div className="mb-6 bg-gradient-to-r from-[#05968f] to-[#05968f] text-white p-3 rounded-xl text-center">
            <p className="font-semibold">🎉 {currentOffer.name} - {currentOffer.discount}% OFF applied! 🎉</p>
          </div>
        )}

        <div className="grid md:grid-cols-5 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg sticky top-24 overflow-hidden">
              <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Order Summary</h3>
                <p className="text-white/80 text-sm">Review your order details</p>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 pb-4 border-b">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#07a8a0]/10 to-[#05968f]/10 rounded-xl flex items-center justify-center">
                    <span className="text-3xl">
                      {product.category === 'Burger' && '🍔'}
                      {product.category === 'Sides' && '🍟'}
                      {product.category === 'Beverages' && '🥤'}
                      {product.category === 'Snacks' && '🍗'}
                      {product.category === 'Wrap' && '🌯'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{product.name}</h4>
                    <p className="text-sm text-gray-500">{product.description}</p>
                  </div>
                </div>

                <div className="py-4 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Original Price</span>
                    <span className="font-semibold">Rs. {product.price}</span>
                  </div>
                  
                  {currentOffer && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({currentOffer.discount}%)</span>
                      <span>- Rs. {Math.round(product.price * currentOffer.discount / 100)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Price after discount</span>
                    <span className="font-semibold text-[#07a8a0]">Rs. {discountedPrice}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Quantity</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: Math.max(1, formData.quantity - 1) })}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600 font-bold"
                      >
                        -
                      </button>
                      <span className="font-semibold text-gray-800 w-8 text-center">{formData.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: Math.min(10, formData.quantity + 1) })}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-lg font-bold pt-3 border-t">
                    <span>Total Amount</span>
                    <span className="text-[#07a8a0]">Rs. {totalAmount}</span>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-4 mt-4">
                  <div className="flex items-center gap-2 text-green-600 mb-2">
                    <span className="text-sm">✅</span>
                    <span className="text-sm font-semibold">Free Delivery</span>
                  </div>
                  <p className="text-xs text-gray-500">Estimated delivery time: 30-40 minutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Form */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Complete Your Order</h2>
                <p className="text-gray-500 mb-6">Fill in your details to place order</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-400">👤</span>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-gray-300 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] focus:ring-2 focus:ring-[#07a8a0]/20 transition-all"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-400">📞</span>
                      <input
                        type="tel"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        className="w-full border border-gray-300 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] focus:ring-2 focus:ring-[#07a8a0]/20 transition-all"
                        placeholder="0300 1234567"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-400">✉️</span>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-gray-300 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] focus:ring-2 focus:ring-[#07a8a0]/20 transition-all"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Branch <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-400">🏪</span>
                      <select
                        value={formData.branchId}
                        onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                        className="w-full border border-gray-300 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] focus:ring-2 focus:ring-[#07a8a0]/20 transition-all appearance-none bg-white"
                        required
                      >
                        <option value="">Select a branch</option>
                        {safeBranches.map((branch) => (
                          <option key={branch.id} value={branch.id}>
                            {branch.name} - {branch.location}
                          </option>
                        ))}
                      </select>
                      <span className="absolute right-3 top-3 text-gray-400">▼</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Instructions (Optional)
                    </label>
                    <textarea
                      value={formData.specialInstructions}
                      onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] focus:ring-2 focus:ring-[#07a8a0]/20 transition-all"
                      rows="3"
                      placeholder="Extra sauce, no onions, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Placing Order...
                      </span>
                    ) : (
                      `Confirm Order ${currentOffer ? `(${currentOffer.discount}% OFF)` : ''}`
                    )}
                  </button>
                </form>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
              <h4 className="font-semibold text-gray-800 mb-4">Payment Methods</h4>
              <div className="flex gap-4 flex-wrap">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                  <span className="text-xl">💵</span>
                  <span className="text-sm text-gray-600">Cash on Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPlacement;