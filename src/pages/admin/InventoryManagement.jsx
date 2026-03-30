import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBranches, editBranch } from '../../redux/branchesSlice';
import { toast } from 'react-toastify';

const InventoryManagement = () => {
  const dispatch = useDispatch();
  // ✅ Safety: Default values if Redux state is undefined
  const { items: branches, loading } = useSelector((state) => state.branches || { items: [], loading: false });
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [inventory, setInventory] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  // ✅ Safe branches array
  const safeBranches = branches && Array.isArray(branches) ? branches : [];

  // Filter branches
  const filteredBranches = safeBranches.filter(branch =>
    branch.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredBranches.length / itemsPerPage);
  const paginatedBranches = filteredBranches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ✅ Statistics with safety
  const totalBranches = safeBranches.length;
  const totalStock = safeBranches.reduce((acc, branch) => {
    const inv = branch.inventory || {};
    return acc + (inv.chicken || 0) + (inv.beef || 0) + (inv.mutton || 0) + (inv.bread || 0) + (inv.fries || 0) + (inv.drinks || 0);
  }, 0);
  const lowStockBranches = safeBranches.filter(branch => {
    const inv = branch.inventory || {};
    const total = (inv.chicken || 0) + (inv.beef || 0) + (inv.mutton || 0) + (inv.bread || 0) + (inv.fries || 0) + (inv.drinks || 0);
    return total < 100;
  }).length;
  
  // Average stock per branch
  const avgStock = totalBranches > 0 ? Math.round(totalStock / totalBranches) : 0;

  const handleAddStock = (branch) => {
    setSelectedBranch(branch);
    setInventory(branch.inventory || {});
    setIsModalOpen(true);
  };

  const handleUpdateInventory = async () => {
    const updatedBranch = {
      ...selectedBranch,
      inventory: inventory
    };
    
    await dispatch(editBranch({ id: selectedBranch.id, branch: updatedBranch }));
    toast.success(`✅ Inventory updated for ${selectedBranch.name}!`);
    setIsModalOpen(false);
    // Refresh branches
    dispatch(fetchBranches());
  };

  const updateInventoryItem = (item, value) => {
    setInventory({
      ...inventory,
      [item]: parseInt(value) || 0
    });
  };

  const inventoryItems = ['chicken', 'beef', 'mutton', 'bread', 'fries', 'drinks'];
  const itemLabels = {
    chicken: '🍗 Chicken',
    beef: '🥩 Beef',
    mutton: '🍖 Mutton',
    bread: '🍞 Bread',
    fries: '🍟 Fries',
    drinks: '🥤 Drinks'
  };
  const itemUnits = {
    chicken: 'kg',
    beef: 'kg',
    mutton: 'kg',
    bread: 'pcs',
    fries: 'kg',
    drinks: 'bottles'
  };

  const getStockStatus = (quantity) => {
    if (quantity === 0) return { color: 'text-red-600', bg: 'bg-red-100', text: 'Out of Stock' };
    if (quantity < 20) return { color: 'text-orange-600', bg: 'bg-orange-100', text: 'Low Stock' };
    if (quantity < 50) return { color: 'text-yellow-600', bg: 'bg-yellow-100', text: 'Medium' };
    return { color: 'text-green-600', bg: 'bg-green-100', text: 'In Stock' };
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-4xl">📦</span>
          Inventory Management
        </h2>
        <p className="text-gray-500">Manage stock levels across all branches</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm">Total Branches</p>
              <p className="text-3xl font-bold mt-1">{totalBranches}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              🏪
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Stock Items</p>
              <p className="text-3xl font-bold mt-1">{totalStock.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              📦
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">Low Stock Alerts</p>
              <p className="text-3xl font-bold mt-1">{lowStockBranches}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              ⚠️
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Avg Stock/Branch</p>
              <p className="text-3xl font-bold mt-1">{avgStock}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              📊
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search branches by name or location..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full border-2 border-gray-200 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] transition-all"
          />
        </div>
        <div className="mt-4 text-sm text-gray-500">
          Found {filteredBranches.length} branch{filteredBranches.length !== 1 ? 'es' : ''}
        </div>
      </div>

      {/* Branches Grid */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#07a8a0]"></div>
          <p className="mt-4 text-gray-500">Loading inventory data...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {paginatedBranches.map((branch) => {
              const inv = branch.inventory || {};
              const totalBranchStock = (inv.chicken || 0) + (inv.beef || 0) + (inv.mutton || 0) + (inv.bread || 0) + (inv.fries || 0) + (inv.drinks || 0);
              const stockStatus = getStockStatus(totalBranchStock);
              
              return (
                <div key={branch.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold">{branch.name}</h3>
                        <p className="text-white/80 text-sm mt-1 flex items-center gap-1">
                          <span>📍</span> {branch.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`px-3 py-1 rounded-lg text-sm font-semibold ${stockStatus.bg} ${stockStatus.color}`}>
                          {stockStatus.text}
                        </div>
                        <p className="text-white/80 text-xs mt-1">Total: {totalBranchStock} items</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Inventory Items Grid */}
                  <div className="p-5">
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <span>📋</span> Current Stock Levels
                    </h4>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {inventoryItems.map((item) => {
                        const quantity = branch.inventory?.[item] || 0;
                        const itemStatus = getStockStatus(quantity);
                        return (
                          <div key={item} className="bg-gray-50 rounded-xl p-3">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm text-gray-600">{itemLabels[item]}</span>
                              <span className="text-xs text-gray-400">{itemUnits[item]}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={`text-xl font-bold ${itemStatus.color}`}>
                                {quantity}
                              </span>
                              {quantity < 20 && quantity > 0 && (
                                <span className="text-xs text-orange-500">⚠️ Low</span>
                              )}
                              {quantity === 0 && (
                                <span className="text-xs text-red-500">Out!</span>
                              )}
                            </div>
                            {/* Progress Bar */}
                            <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full transition-all ${
                                  quantity === 0 ? 'bg-red-500' :
                                  quantity < 20 ? 'bg-orange-500' :
                                  quantity < 50 ? 'bg-yellow-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${Math.min(100, (quantity / 100) * 100)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    <button
                      onClick={() => handleAddStock(branch)}
                      className="w-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white px-4 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <span className="text-xl">➕</span>
                      Add / Update Stock
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredBranches.length === 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-gray-500 font-medium">No branches found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search</p>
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

      {/* Modal for Adding Stock */}
      {isModalOpen && selectedBranch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span>📦</span> Update Stock
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            <p className="text-gray-500 mb-4">{selectedBranch.name} - {selectedBranch.location}</p>
            
            <div className="space-y-4 mb-6">
              {inventoryItems.map((item) => (
                <div key={item}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <span>{itemLabels[item]}</span>
                    <span className="text-xs text-gray-400">({itemUnits[item]})</span>
                  </label>
                  <input
                    type="number"
                    value={inventory[item] || 0}
                    onChange={(e) => updateInventoryItem(item, e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
              ))}
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateInventory}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Update Inventory
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;