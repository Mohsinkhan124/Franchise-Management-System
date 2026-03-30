// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { signOut } from 'firebase/auth';
// import auth from '../../Config/firebase';
// import { toast } from 'react-toastify';
// import { useSelector, useDispatch } from 'react-redux';
// import { fetchBranches } from '../../redux/branchesSlice';
// import { fetchProducts } from '../../redux/productsSlice';
// import { fetchOffers } from '../../redux/offersSlice';
// import ProductManagement from './ProductManagement';
// import BranchManagement from './BranchManagement';
// import InventoryManagement from './InventoryManagement';
// import EmployeeList from './EmployeeList';
// import OffersManagement from './OffersManagement';

// const AdminDashboard = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
//   const { items: branches } = useSelector((state) => state.branches);
//   const { items: products } = useSelector((state) => state.products);
//   const { items: offers } = useSelector((state) => state.offers);
//   const currentUser = localStorage.getItem('currentUser');
//   const userData = currentUser ? JSON.parse(currentUser) : null;

//   useEffect(() => {
//     dispatch(fetchBranches());
//     dispatch(fetchProducts());
//     dispatch(fetchOffers());
//   }, [dispatch]);

//   const handleLogout = () => {
//     signOut(auth).then(() => {
//       localStorage.removeItem('currentUser');
//       localStorage.removeItem('Register');
//       toast.success('Logged out successfully');
//       navigate('/');
//     });
//   };

//   // Calculate statistics
//   const totalBranches = branches.length;
//   const totalProducts = products.length;
//   const totalEmployees = branches.reduce((acc, branch) => acc + (branch.employees?.length || 0), 0);
//   const totalOrders = 156; // You can fetch from API
//   const totalRevenue = 456780; // You can fetch from API
//   const activeOffers = offers.length;

//   const menuItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: '📊', color: 'bg-blue-500' },
//     { id: 'branches', label: 'Branches', icon: '🏪', color: 'bg-emerald-500' },
//     { id: 'products', label: 'Products', icon: '🍔', color: 'bg-purple-500' },
//     { id: 'inventory', label: 'Inventory', icon: '📦', color: 'bg-amber-500' },
//     { id: 'employees', label: 'Employees', icon: '👥', color: 'bg-rose-500' },
//     { id: 'offers', label: 'Offers', icon: '🏷️', color: 'bg-indigo-500' },
//   ];

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'products':
//         return <ProductManagement />;
//       case 'branches':
//         return <BranchManagement />;
//       case 'inventory':
//         return <InventoryManagement />;
//       case 'employees':
//         return <EmployeeList />;
//       case 'offers':
//         return <OffersManagement />;
//       default:
//         return (
//           <div className="space-y-8">
//             {/* Welcome Header */}
//             <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] rounded-2xl p-8 text-white">
//               <div className="flex items-center justify-between flex-wrap gap-4">
//                 <div>
//                   <h2 className="text-3xl font-bold mb-2">
//                     Welcome back, {userData?.name || 'Admin'}! 👋
//                   </h2>
//                   <p className="text-white/80">
//                     Here's what's happening with your franchise today.
//                   </p>
//                 </div>
//                 <div className="bg-white/20 rounded-xl p-3 backdrop-blur">
//                   <span className="text-2xl">📅</span>
//                   <span className="ml-2">
//                     {new Date().toLocaleDateString('en-PK', { 
//                       weekday: 'long', 
//                       year: 'numeric', 
//                       month: 'long', 
//                       day: 'numeric' 
//                     })}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Statistics Cards */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
//                     <span className="text-2xl">🏪</span>
//                   </div>
//                   <span className="text-3xl font-bold text-blue-600">{totalBranches}</span>
//                 </div>
//                 <h3 className="text-gray-600 font-medium">Total Branches</h3>
//                 <p className="text-sm text-gray-400 mt-1">Across Pakistan</p>
//               </div>

//               <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
//                     <span className="text-2xl">🍔</span>
//                   </div>
//                   <span className="text-3xl font-bold text-purple-600">{totalProducts}</span>
//                 </div>
//                 <h3 className="text-gray-600 font-medium">Total Products</h3>
//                 <p className="text-sm text-gray-400 mt-1">In menu catalog</p>
//               </div>

//               <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
//                     <span className="text-2xl">👥</span>
//                   </div>
//                   <span className="text-3xl font-bold text-green-600">{totalEmployees}</span>
//                 </div>
//                 <h3 className="text-gray-600 font-medium">Total Employees</h3>
//                 <p className="text-sm text-gray-400 mt-1">Across all branches</p>
//               </div>

//               <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
//                     <span className="text-2xl">🏷️</span>
//                   </div>
//                   <span className="text-3xl font-bold text-orange-600">{activeOffers}</span>
//                 </div>
//                 <h3 className="text-gray-600 font-medium">Active Offers</h3>
//                 <p className="text-sm text-gray-400 mt-1">Running promotions</p>
//               </div>
//             </div>

//             {/* Quick Actions & Recent Activity */}
//             <div className="grid lg:grid-cols-3 gap-6">
//               {/* Quick Actions */}
//               <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
//                 <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
//                   <span>⚡</span> Quick Actions
//                 </h3>
//                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//                   <button
//                     onClick={() => setActiveTab('branches')}
//                     className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
//                   >
//                     <div className="text-2xl mb-2">🏪</div>
//                     <div className="font-semibold">Add Branch</div>
//                     <div className="text-xs opacity-80">Create new location</div>
//                   </button>
//                   <button
//                     onClick={() => setActiveTab('products')}
//                     className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
//                   >
//                     <div className="text-2xl mb-2">🍔</div>
//                     <div className="font-semibold">Add Product</div>
//                     <div className="text-xs opacity-80">Add to menu</div>
//                   </button>
//                   <button
//                     onClick={() => setActiveTab('offers')}
//                     className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
//                   >
//                     <div className="text-2xl mb-2">🏷️</div>
//                     <div className="font-semibold">Create Offer</div>
//                     <div className="text-xs opacity-80">Launch discount</div>
//                   </button>
//                   <button
//                     onClick={() => setActiveTab('inventory')}
//                     className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
//                   >
//                     <div className="text-2xl mb-2">📦</div>
//                     <div className="font-semibold">Update Stock</div>
//                     <div className="text-xs opacity-80">Manage inventory</div>
//                   </button>
//                   <button
//                     onClick={() => setActiveTab('employees')}
//                     className="bg-gradient-to-r from-rose-500 to-rose-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
//                   >
//                     <div className="text-2xl mb-2">👥</div>
//                     <div className="font-semibold">View Staff</div>
//                     <div className="text-xs opacity-80">All employees</div>
//                   </button>
//                 </div>
//               </div>

//               {/* Recent Activity */}
//               <div className="bg-white rounded-2xl shadow-lg p-6">
//                 <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
//                   <span>🔄</span> Recent Activity
//                 </h3>
//                 <div className="space-y-4">
//                   <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
//                     <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-800">Order #2345 delivered</p>
//                       <p className="text-xs text-gray-400">2 hours ago</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
//                     <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">🏪</div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-800">New branch added - Multan</p>
//                       <p className="text-xs text-gray-400">Yesterday</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
//                     <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">🍔</div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-800">New product added - Chicken Wings</p>
//                       <p className="text-xs text-gray-400">2 days ago</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">🏷️</div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-800">Summer Sale offer active</p>
//                       <p className="text-xs text-gray-400">3 days ago</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Sidebar for Desktop */}
//       <div className="hidden md:flex fixed inset-y-0 left-0 w-72 bg-white shadow-2xl z-30">
//         <div className="flex flex-col w-full">
//           {/* Logo Area */}
//           <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-6">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
//                 🍔
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold text-white">Foodie Franchise</h1>
//                 <p className="text-xs text-white/70">Admin Portal</p>
//               </div>
//             </div>
//           </div>

//           {/* Admin Profile */}
//           <div className="p-6 border-b border-gray-100">
//             <div className="flex items-center gap-3">
//               <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] flex items-center justify-center text-white text-lg font-bold">
//                 {userData?.name?.charAt(0) || 'A'}
//               </div>
//               <div>
//                 <p className="font-semibold text-gray-800">{userData?.name || 'Admin User'}</p>
//                 <p className="text-xs text-gray-500">Administrator</p>
//               </div>
//             </div>
//           </div>

//           {/* Navigation Menu */}
//           <nav className="flex-1 p-4 space-y-2">
//             {menuItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => setActiveTab(item.id)}
//                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
//                   activeTab === item.id
//                     ? 'bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white shadow-lg'
//                     : 'text-gray-600 hover:bg-gray-100'
//                 }`}
//               >
//                 <span className="text-xl">{item.icon}</span>
//                 <span className="font-medium">{item.label}</span>
//                 {activeTab === item.id && (
//                   <span className="ml-auto text-sm">→</span>
//                 )}
//               </button>
//             ))}
//           </nav>

//           {/* Logout Button */}
//           <div className="p-4 border-t border-gray-100">
//             <button
//               onClick={handleLogout}
//               className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200"
//             >
//               <span className="text-xl">🚪</span>
//               <span className="font-medium">Logout</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Header */}
//       <div className="md:hidden bg-white shadow-md sticky top-0 z-40">
//         <div className="flex justify-between items-center px-4 py-3">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-[#07a8a0] rounded-lg flex items-center justify-center text-white">
//               🍔
//             </div>
//             <h1 className="text-lg font-bold text-gray-800">Admin Panel</h1>
//           </div>
//           <button
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             className="p-2 rounded-lg hover:bg-gray-100"
//           >
//             <span className="text-2xl">☰</span>
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div className="absolute top-full left-0 right-0 bg-white shadow-lg z-50 p-4">
//             <div className="space-y-2">
//               {menuItems.map((item) => (
//                 <button
//                   key={item.id}
//                   onClick={() => {
//                     setActiveTab(item.id);
//                     setIsMobileMenuOpen(false);
//                   }}
//                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${
//                     activeTab === item.id
//                       ? 'bg-[#07a8a0] text-white'
//                       : 'text-gray-600 hover:bg-gray-100'
//                   }`}
//                 >
//                   <span>{item.icon}</span>
//                   <span>{item.label}</span>
//                 </button>
//               ))}
//               <button
//                 onClick={handleLogout}
//                 className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50"
//               >
//                 <span>🚪</span>
//                 <span>Logout</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Main Content */}
//       <div className="md:ml-72">
//         {/* Desktop Navbar */}
//         <div className="hidden md:block bg-white shadow-sm sticky top-0 z-20">
//           <div className="flex justify-between items-center px-8 py-4">
//             <div className="flex items-center gap-4">
//               <h2 className="text-xl font-semibold text-gray-800">
//                 {menuItems.find(m => m.id === activeTab)?.label || 'Dashboard'}
//               </h2>
//             </div>
//             <div className="flex items-center gap-4">
//               <button className="relative p-2 rounded-lg hover:bg-gray-100">
//                 <span className="text-xl">🔔</span>
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </button>
//               <button className="p-2 rounded-lg hover:bg-gray-100">
//                 <span className="text-xl">⚙️</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="p-6 md:p-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import auth from '../../Config/firebase';
import { toast } from 'react-toastify';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBranches } from '../../redux/branchesSlice';
import { fetchProducts } from '../../redux/productsSlice';
import { fetchOffers } from '../../redux/offersSlice';
import ProductManagement from './ProductManagement';
import BranchManagement from './BranchManagement';
import InventoryManagement from './InventoryManagement';
import EmployeeList from './EmployeeList';
import OffersManagement from './OffersManagement';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // ✅ Safety: Default values if Redux state is undefined
  const { items: branches, loading: branchesLoading } = useSelector((state) => state.branches || { items: [], loading: false });
  const { items: products } = useSelector((state) => state.products || { items: [] });
  const { items: offers } = useSelector((state) => state.offers || { items: [] });
  
  const currentUser = localStorage.getItem('currentUser');
  const userData = currentUser ? JSON.parse(currentUser) : null;

  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchProducts());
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

  // ✅ Safety: Check if arrays exist before using .length
  const totalBranches = branches && Array.isArray(branches) ? branches.length : 0;
  const totalProducts = products && Array.isArray(products) ? products.length : 0;
  const totalEmployees = branches && Array.isArray(branches) 
    ? branches.reduce((acc, branch) => acc + (branch.employees?.length || 0), 0) 
    : 0;
  const totalOrders = 156;
  const totalRevenue = 456780;
  const activeOffers = offers && Array.isArray(offers) ? offers.length : 0;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'branches', label: 'Branches', icon: '🏪' },
    { id: 'products', label: 'Products', icon: '🍔' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'employees', label: 'Employees', icon: '👥' },
    { id: 'offers', label: 'Offers', icon: '🏷️' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return <ProductManagement />;
      case 'branches':
        return <BranchManagement />;
      case 'inventory':
        return <InventoryManagement />;
      case 'employees':
        return <EmployeeList />;
      case 'offers':
        return <OffersManagement />;
      default:
        return (
          <div className="space-y-8">
            {/* Welcome Header */}
            <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-3xl font-bold mb-2">
                    Welcome back, {userData?.name || 'Admin'}! 👋
                  </h2>
                  <p className="text-white/80">
                    Here's what's happening with your franchise today.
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

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🏪</span>
                  </div>
                  <span className="text-3xl font-bold text-blue-600">{totalBranches}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Total Branches</h3>
                <p className="text-sm text-gray-400 mt-1">Across Pakistan</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🍔</span>
                  </div>
                  <span className="text-3xl font-bold text-purple-600">{totalProducts}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Total Products</h3>
                <p className="text-sm text-gray-400 mt-1">In menu catalog</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">👥</span>
                  </div>
                  <span className="text-3xl font-bold text-green-600">{totalEmployees}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Total Employees</h3>
                <p className="text-sm text-gray-400 mt-1">Across all branches</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🏷️</span>
                  </div>
                  <span className="text-3xl font-bold text-orange-600">{activeOffers}</span>
                </div>
                <h3 className="text-gray-600 font-medium">Active Offers</h3>
                <p className="text-sm text-gray-400 mt-1">Running promotions</p>
              </div>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Quick Actions */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span>⚡</span> Quick Actions
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => setActiveTab('branches')}
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
                  >
                    <div className="text-2xl mb-2">🏪</div>
                    <div className="font-semibold">Add Branch</div>
                    <div className="text-xs opacity-80">Create new location</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('products')}
                    className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
                  >
                    <div className="text-2xl mb-2">🍔</div>
                    <div className="font-semibold">Add Product</div>
                    <div className="text-xs opacity-80">Add to menu</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('offers')}
                    className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
                  >
                    <div className="text-2xl mb-2">🏷️</div>
                    <div className="font-semibold">Create Offer</div>
                    <div className="text-xs opacity-80">Launch discount</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('inventory')}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
                  >
                    <div className="text-2xl mb-2">📦</div>
                    <div className="font-semibold">Update Stock</div>
                    <div className="text-xs opacity-80">Manage inventory</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('employees')}
                    className="bg-gradient-to-r from-rose-500 to-rose-600 text-white p-4 rounded-xl hover:shadow-lg transition-all text-left"
                  >
                    <div className="text-2xl mb-2">👥</div>
                    <div className="font-semibold">View Staff</div>
                    <div className="text-xs opacity-80">All employees</div>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span>🔄</span> Recent Activity
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Order #2345 delivered</p>
                      <p className="text-xs text-gray-400">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">🏪</div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">New branch added - Multan</p>
                      <p className="text-xs text-gray-400">Yesterday</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">🍔</div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">New product added - Chicken Wings</p>
                      <p className="text-xs text-gray-400">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">🏷️</div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Summer Sale offer active</p>
                      <p className="text-xs text-gray-400">3 days ago</p>
                    </div>
                  </div>
                </div>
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
                🍔
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Foodie Franchise</h1>
                <p className="text-xs text-white/70">Admin Portal</p>
              </div>
            </div>
          </div>

          {/* Admin Profile */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] flex items-center justify-center text-white text-lg font-bold">
                {userData?.name?.charAt(0) || 'A'}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{userData?.name || 'Admin User'}</p>
                <p className="text-xs text-gray-500">Administrator</p>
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
              🍔
            </div>
            <h1 className="text-lg font-bold text-gray-800">Admin Panel</h1>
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
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <span className="text-xl">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <span className="text-xl">⚙️</span>
              </button>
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

export default AdminDashboard;