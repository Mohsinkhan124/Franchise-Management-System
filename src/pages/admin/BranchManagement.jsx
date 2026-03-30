import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBranches, createBranch, editBranch, removeBranch } from '../../redux/branchesSlice';
import { toast } from 'react-toastify';

const BranchManagement = () => {
  const dispatch = useDispatch();
  // ✅ Safety: Default values if Redux state is undefined
  const { items: branches, loading } = useSelector((state) => state.branches || { items: [], loading: false });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [viewDetails, setViewDetails] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    managerId: '',
    managerEmail: '',
    inventory: {
      chicken: 0,
      beef: 0,
      mutton: 0,
      bread: 0,
      fries: 0,
      drinks: 0
    }
  });

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  // ✅ Safe branches array
  const safeBranches = branches && Array.isArray(branches) ? branches : [];

  // Filter branches
  const filteredBranches = safeBranches.filter(branch => 
    branch.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.managerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredBranches.length / itemsPerPage);
  const paginatedBranches = filteredBranches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ✅ Statistics with safety
  const totalBranches = safeBranches.length;
  const totalEmployees = safeBranches.reduce((acc, b) => acc + (b.employees?.length || 0), 0);
  const totalReviews = safeBranches.reduce((acc, b) => acc + (b.reviews?.length || 0), 0);
  const totalInventory = safeBranches.reduce((acc, b) => {
    const inv = b.inventory || {};
    return acc + (inv.chicken || 0) + (inv.beef || 0) + (inv.mutton || 0) + (inv.bread || 0) + (inv.fries || 0) + (inv.drinks || 0);
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const branchData = {
      ...formData,
      employees: editingBranch?.employees || [],
      reviews: editingBranch?.reviews || []
    };

    if (editingBranch) {
      await dispatch(editBranch({ id: editingBranch.id, branch: branchData }));
      toast.success('Branch updated successfully!');
    } else {
      await dispatch(createBranch(branchData));
      toast.success('Branch added successfully!');
    }

    setIsModalOpen(false);
    setEditingBranch(null);
    setFormData({
      name: '',
      location: '',
      managerId: '',
      managerEmail: '',
      inventory: {
        chicken: 0,
        beef: 0,
        mutton: 0,
        bread: 0,
        fries: 0,
        drinks: 0
      }
    });
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This will also delete all employees and reviews for this branch.`)) {
      await dispatch(removeBranch(id));
      toast.success('Branch deleted successfully!');
    }
  };

  const handleEdit = (branch) => {
    setEditingBranch(branch);
    setFormData({
      name: branch.name,
      location: branch.location,
      managerId: branch.managerId,
      managerEmail: branch.managerEmail,
      inventory: branch.inventory || {
        chicken: 0,
        beef: 0,
        mutton: 0,
        bread: 0,
        fries: 0,
        drinks: 0
      }
    });
    setIsModalOpen(true);
  };

  const handleViewDetails = (branch) => {
    setViewDetails(branch);
  };

  const updateInventory = (item, value) => {
    setFormData({
      ...formData,
      inventory: {
        ...formData.inventory,
        [item]: parseInt(value) || 0
      }
    });
  };

  const getTotalInventory = (inventory) => {
    if (!inventory) return 0;
    return Object.values(inventory).reduce((a, b) => (a || 0) + (b || 0), 0);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-4xl">🏪</span>
          Branch Management
        </h2>
        <p className="text-gray-500">Manage all your franchise locations</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Branches</p>
              <p className="text-3xl font-bold mt-1">{totalBranches}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              🏪
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm">Total Employees</p>
              <p className="text-3xl font-bold mt-1">{totalEmployees}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              👥
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Total Reviews</p>
              <p className="text-3xl font-bold mt-1">{totalReviews}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              ⭐
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">Inventory Items</p>
              <p className="text-3xl font-bold mt-1">{totalInventory.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              📦
            </div>
          </div>
        </div>
      </div>

      {/* Search and Add Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search branches by name, location, or manager email..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border-2 border-gray-200 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] transition-all"
              />
            </div>
          </div>
          <button
            onClick={() => {
              setEditingBranch(null);
              setFormData({
                name: '',
                location: '',
                managerId: '',
                managerEmail: '',
                inventory: {
                  chicken: 0,
                  beef: 0,
                  mutton: 0,
                  bread: 0,
                  fries: 0,
                  drinks: 0
                }
              });
              setIsModalOpen(true);
            }}
            className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            Add Branch
          </button>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-500">
          Found {filteredBranches.length} branch{filteredBranches.length !== 1 ? 'es' : ''}
        </div>
      </div>

      {/* Branches Grid */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#07a8a0]"></div>
          <p className="mt-4 text-gray-500">Loading branches...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedBranches.map((branch) => (
              <div key={branch.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Header */}
                <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{branch.name}</h3>
                      <p className="text-white/80 text-sm mt-1 flex items-center gap-1">
                        <span>📍</span> {branch.location}
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                      🏪
                    </div>
                  </div>
                </div>
                
                {/* Body */}
                <div className="p-5">
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400">🆔</span>
                      <span className="text-gray-600">Manager ID:</span>
                      <span className="font-medium text-gray-800">{branch.managerId}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400">✉️</span>
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium text-gray-800 truncate">{branch.managerEmail}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400">👥</span>
                      <span className="text-gray-600">Employees:</span>
                      <span className="font-medium text-emerald-600">{branch.employees?.length || 0}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400">⭐</span>
                      <span className="text-gray-600">Reviews:</span>
                      <span className="font-medium text-amber-600">{branch.reviews?.length || 0}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-400">📦</span>
                      <span className="text-gray-600">Inventory:</span>
                      <span className="font-medium text-blue-600">{getTotalInventory(branch.inventory)} items</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleViewDetails(branch)}
                      className="flex-1 bg-gray-500 text-white px-3 py-2 rounded-xl hover:bg-gray-600 transition-colors text-sm flex items-center justify-center gap-1"
                    >
                      <span>👁️</span> View
                    </button>
                    <button
                      onClick={() => handleEdit(branch)}
                      className="flex-1 bg-amber-500 text-white px-3 py-2 rounded-xl hover:bg-amber-600 transition-colors text-sm flex items-center justify-center gap-1"
                    >
                      <span>✏️</span> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(branch.id, branch.name)}
                      className="flex-1 bg-red-500 text-white px-3 py-2 rounded-xl hover:bg-red-600 transition-colors text-sm flex items-center justify-center gap-1"
                    >
                      <span>🗑️</span> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredBranches.length === 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">🏪</div>
              <p className="text-gray-500 font-medium">No branches found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search or add a new branch</p>
              <button
                onClick={() => {
                  setEditingBranch(null);
                  setFormData({
                    name: '',
                    location: '',
                    managerId: '',
                    managerEmail: '',
                    inventory: {
                      chicken: 0,
                      beef: 0,
                      mutton: 0,
                      bread: 0,
                      fries: 0,
                      drinks: 0
                    }
                  });
                  setIsModalOpen(true);
                }}
                className="mt-4 bg-[#07a8a0] text-white px-4 py-2 rounded-lg hover:bg-[#05968f] transition-colors"
              >
                + Add Branch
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

      {/* Modal for Add/Edit Branch - Rest of your code remains same */}
      {/* ... (modal code same rahega) ... */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-screen overflow-y-auto m-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-800">
                {editingBranch ? '✏️ Edit Branch' : '➕ Add New Branch'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Branch Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Lahore Branch"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Lahore"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Manager ID *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., manager_lhr"
                    value={formData.managerId}
                    onChange={(e) => setFormData({ ...formData, managerId: e.target.value })}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Manager Email *
                  </label>
                  <input
                    type="email"
                    placeholder="manager@branch.com"
                    value={formData.managerEmail}
                    onChange={(e) => setFormData({ ...formData, managerEmail: e.target.value })}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all"
                    required
                  />
                </div>
              </div>

              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>📦</span> Initial Inventory
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">🍗 Chicken (kg)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.inventory.chicken}
                    onChange={(e) => updateInventory('chicken', e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">🥩 Beef (kg)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.inventory.beef}
                    onChange={(e) => updateInventory('beef', e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">🍖 Mutton (kg)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.inventory.mutton}
                    onChange={(e) => updateInventory('mutton', e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">🍞 Bread (pcs)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.inventory.bread}
                    onChange={(e) => updateInventory('bread', e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">🍟 Fries (kg)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.inventory.fries}
                    onChange={(e) => updateInventory('fries', e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">🥤 Drinks (bottles)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.inventory.drinks}
                    onChange={(e) => updateInventory('drinks', e.target.value)}
                    className="w-full border-2 border-gray-200 rounded-xl p-2 focus:outline-none focus:border-[#07a8a0] transition-all"
                  />
                </div>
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
                  {editingBranch ? 'Update Branch' : 'Save Branch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for View Details */}
      {viewDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-screen overflow-y-auto m-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span>🏪</span> {viewDetails.name}
              </h3>
              <button
                onClick={() => setViewDetails(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="bg-gradient-to-r from-[#07a8a0]/10 to-[#05968f]/10 rounded-xl p-4 mb-4">
              <p className="flex items-center gap-2"><span>📍</span> <strong>Location:</strong> {viewDetails.location}</p>
              <p className="flex items-center gap-2 mt-1"><span>🆔</span> <strong>Manager ID:</strong> {viewDetails.managerId}</p>
              <p className="flex items-center gap-2 mt-1"><span>✉️</span> <strong>Manager Email:</strong> {viewDetails.managerEmail}</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span>📦</span> Inventory
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl">{viewDetails.inventory?.chicken || 0}</p>
                  <p className="text-xs text-gray-500">🍗 Chicken (kg)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl">{viewDetails.inventory?.beef || 0}</p>
                  <p className="text-xs text-gray-500">🥩 Beef (kg)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl">{viewDetails.inventory?.mutton || 0}</p>
                  <p className="text-xs text-gray-500">🍖 Mutton (kg)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl">{viewDetails.inventory?.bread || 0}</p>
                  <p className="text-xs text-gray-500">🍞 Bread (pcs)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl">{viewDetails.inventory?.fries || 0}</p>
                  <p className="text-xs text-gray-500">🍟 Fries (kg)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl">{viewDetails.inventory?.drinks || 0}</p>
                  <p className="text-xs text-gray-500">🥤 Drinks</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span>👥</span> Employees ({viewDetails.employees?.length || 0})
              </h4>
              {viewDetails.employees?.length > 0 ? (
                <div className="space-y-2">
                  {viewDetails.employees.map((emp) => (
                    <div key={emp.id} className="bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                      <div>
                        <p className="font-medium">{emp.name}</p>
                        <p className="text-xs text-gray-500">{emp.email}</p>
                      </div>
                      <p className="text-sm text-gray-600">{emp.contact}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No employees yet</p>
              )}
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span>⭐</span> Reviews ({viewDetails.reviews?.length || 0})
              </h4>
              {viewDetails.reviews?.length > 0 ? (
                <div className="space-y-2">
                  {viewDetails.reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium">{review.userName}</p>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`text-sm ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{review.comment}</p>
                      <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No reviews yet</p>
              )}
            </div>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setViewDetails(null)}
                className="px-6 py-2 bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white rounded-xl hover:shadow-lg transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BranchManagement;