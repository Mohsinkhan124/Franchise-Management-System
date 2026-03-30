import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import auth from '../../Config/firebase';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBranches } from '../../redux/branchesSlice';
import { fetchProducts } from '../../redux/productsSlice';
import ProductListView from './ProductListView';
import BranchInventory from './BranchInventory';
import EmployeeManagement from './EmployeeManagement';
import ReviewsView from './ReviewsView';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [myBranch, setMyBranch] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // ✅ Safety: Default values if Redux state is undefined
  const { items: branches, loading: branchesLoading } = useSelector((state) => state.branches || { items: [], loading: false });
  const { items: products } = useSelector((state) => state.products || { items: [] });

  const currentUser = localStorage.getItem('currentUser');
  const userData = currentUser ? JSON.parse(currentUser) : null;

  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    // ✅ Safety check for branches and userData
    if (branches && branches.length > 0 && userData && userData.email) {
      const branch = branches.find(b => b.managerEmail === userData.email);
      setMyBranch(branch);
    }
  }, [branches, userData]);

  const handleLogout = () => {
    signOut(auth).then(() => {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('Register');
      toast.success('Logged out successfully');
      navigate('/');
    });
  };

  // ✅ Calculate statistics with safety
  const totalEmployees = myBranch?.employees 
    ? (Array.isArray(myBranch.employees) ? myBranch.employees.length : Object.values(myBranch.employees).length)
    : 0;
  
  const totalReviews = myBranch?.reviews 
    ? (Array.isArray(myBranch.reviews) ? myBranch.reviews.length : Object.values(myBranch.reviews).length)
    : 0;
  
  const avgRating = myBranch?.reviews && totalReviews > 0 
    ? (() => {
        const reviewsArray = Array.isArray(myBranch.reviews) ? myBranch.reviews : Object.values(myBranch.reviews);
        const sum = reviewsArray.reduce((acc, r) => acc + (r.rating || 0), 0);
        return (sum / totalReviews).toFixed(1);
      })()
    : 0;
  
  const totalInventory = myBranch?.inventory 
    ? Object.values(myBranch.inventory).reduce((a, b) => (a || 0) + (b || 0), 0)
    : 0;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'employees', label: 'Employees', icon: '👥' },
    { id: 'products', label: 'Products', icon: '🍔' },
    { id: 'reviews', label: 'Reviews', icon: '⭐' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return <ProductListView products={products || []} />;
      case 'inventory':
        return <BranchInventory branch={myBranch} onUpdate={() => dispatch(fetchBranches())} />;
      case 'employees':
        return <EmployeeManagement branch={myBranch} onUpdate={() => dispatch(fetchBranches())} />;
      case 'reviews':
        return <ReviewsView branch={myBranch} />;
      default:
        return (
          <div className="space-y-8">
            {/* Welcome Header */}
            <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-3xl font-bold mb-2">
                    Welcome back, {userData?.name || 'Branch Manager'}! 👋
                  </h2>
                  <p className="text-white/80">
                    Manage your branch operations from here
                  </p>
                </div>
                <div className="bg-white/20 rounded-xl p-3 backdrop-blur">
                  <span className="text-2xl">📅</span>
                  <span className="ml-2">
                    {new Date().toLocaleDateString('en-PK', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Branch Details Card */}
            {myBranch && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-4 text-white">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <span>🏪</span> Your Branch Details
                  </h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#07a8a0]/10 rounded-xl flex items-center justify-center text-xl">
                        🏪
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Branch Name</p>
                        <p className="font-semibold text-gray-800">{myBranch.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl">
                        📍
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="font-semibold text-gray-800">{myBranch.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-xl">
                        🆔
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Manager ID</p>
                        <p className="font-semibold text-gray-800">{myBranch.managerId}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-xl">
                        ✉️
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Manager Email</p>
                        <p className="font-semibold text-gray-800 truncate">{myBranch.managerEmail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#07a8a0]/10 rounded-xl flex items-center justify-center text-2xl">
                    👥
                  </div>
                  <span className="text-3xl font-bold text-[#07a8a0]">{totalEmployees}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Total Employees</h3>
                <p className="text-sm text-gray-400 mt-1">Working at your branch</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#07a8a0]/10 rounded-xl flex items-center justify-center text-2xl">
                    📦
                  </div>
                  <span className="text-3xl font-bold text-[#07a8a0]">{totalInventory}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Inventory Items</h3>
                <p className="text-sm text-gray-400 mt-1">Total stock available</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#07a8a0]/10 rounded-xl flex items-center justify-center text-2xl">
                    ⭐
                  </div>
                  <span className="text-3xl font-bold text-[#07a8a0]">{totalReviews}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Total Reviews</h3>
                <p className="text-sm text-gray-400 mt-1">Customer feedback</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#07a8a0]/10 rounded-xl flex items-center justify-center text-2xl">
                    🏆
                  </div>
                  <span className="text-3xl font-bold text-[#07a8a0]">{avgRating || 0}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Avg Rating</h3>
                <p className="text-sm text-gray-400 mt-1">Out of 5 stars</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>⚡</span> Quick Actions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button
                  onClick={() => setActiveTab('inventory')}
                  className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white p-4 rounded-xl hover:shadow-lg transition-all text-center"
                >
                  <div className="text-2xl mb-2">📦</div>
                  <div className="font-semibold text-sm">Update Stock</div>
                </button>
                <button
                  onClick={() => setActiveTab('employees')}
                  className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white p-4 rounded-xl hover:shadow-lg transition-all text-center"
                >
                  <div className="text-2xl mb-2">👥</div>
                  <div className="font-semibold text-sm">Manage Staff</div>
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white p-4 rounded-xl hover:shadow-lg transition-all text-center"
                >
                  <div className="text-2xl mb-2">🍔</div>
                  <div className="font-semibold text-sm">View Menu</div>
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white p-4 rounded-xl hover:shadow-lg transition-all text-center"
                >
                  <div className="text-2xl mb-2">⭐</div>
                  <div className="font-semibold text-sm">Read Reviews</div>
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  if (branchesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#07a8a0]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar for Desktop */}
      <div className="hidden md:flex fixed inset-y-0 left-0 w-72 bg-white shadow-2xl z-30">
        <div className="flex flex-col w-full">
          {/* Logo Area */}
          <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                🏪
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Foodie Franchise</h1>
                <p className="text-xs text-white/70">Manager Portal</p>
              </div>
            </div>
          </div>

          {/* Manager Profile */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] flex items-center justify-center text-white text-lg font-bold">
                {userData?.name?.charAt(0) || 'M'}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{userData?.name || 'Branch Manager'}</p>
                <p className="text-xs text-gray-500">Branch Manager</p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <span className="ml-auto text-sm">→</span>
                )}
              </button>
            ))}
          </nav>

          

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200"
            >
              <span className="text-xl">🚪</span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden bg-white shadow-md sticky top-0 z-40">
        <div className="flex justify-between items-center px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#07a8a0] rounded-lg flex items-center justify-center text-white">
              🏪
            </div>
            <h1 className="text-lg font-bold text-gray-800">Manager Panel</h1>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <span className="text-2xl">☰</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg z-50 p-4">
            <div className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${
                    activeTab === item.id
                      ? 'bg-[#07a8a0] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50"
              >
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="md:ml-72">
        {/* Desktop Navbar */}
        <div className="hidden md:block bg-white shadow-sm sticky top-0 z-20">
          <div className="flex justify-between items-center px-8 py-4">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {menuItems.find(m => m.id === activeTab)?.label || 'Dashboard'}
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#07a8a0]/10 flex items-center justify-center text-[#07a8a0]">
                  {myBranch?.name?.charAt(0) || 'B'}
                </div>
                <span className="text-sm text-gray-600">{myBranch?.name || 'No Branch'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;