import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBranches } from '../../redux/branchesSlice';

const EmployeeList = () => {
  const dispatch = useDispatch();
  // ✅ Safety: Default values if Redux state is undefined
  const { items: branches, loading } = useSelector((state) => state.branches || { items: [], loading: false });
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  // ✅ Safe branches array
  const safeBranches = branches && Array.isArray(branches) ? branches : [];

  // ✅ Get all employees with branch info - FIXED
  const allEmployees = safeBranches.flatMap(branch => {
    // Firebase employees object ko array mein convert karo
    let employeesArray = [];
    
    if (branch.employees) {
      // Agar employees object hai (with numeric keys like "0", "1")
      if (typeof branch.employees === 'object' && !Array.isArray(branch.employees)) {
        employeesArray = Object.values(branch.employees);
      } 
      // Agar pehle se array hai
      else if (Array.isArray(branch.employees)) {
        employeesArray = branch.employees;
      }
    }
    
    return employeesArray.map(emp => ({
      ...emp,
      branchName: branch.name,
      branchLocation: branch.location,
      branchId: branch.id
    }));
  });

  // Filter employees by branch and search
  const filteredEmployees = allEmployees.filter(emp => {
    const matchesBranch = selectedBranch === 'all' || emp.branchId === selectedBranch;
    const matchesSearch = searchTerm === '' || 
      (emp.name && emp.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (emp.email && emp.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (emp.contact && emp.contact.includes(searchTerm)) ||
      (emp.position && emp.position.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesBranch && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics with safety
  const totalEmployees = allEmployees.length;
  const totalBranches = safeBranches.length;
  const avgEmployeesPerBranch = totalBranches > 0 ? (totalEmployees / totalBranches).toFixed(1) : 0;

  // Get unique branches for filter
  const branchOptions = safeBranches.map(b => ({ id: b.id, name: b.name }));

  const getRoleBadgeColor = (position) => {
    if (!position) return 'bg-gray-100 text-gray-600';
    switch(position.toLowerCase()) {
      case 'manager': return 'bg-purple-100 text-purple-700';
      case 'cashier': return 'bg-blue-100 text-blue-700';
      case 'cook': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-4xl">👥</span>
          Employee Management
        </h2>
        <p className="text-gray-500">View and manage all branch employees</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Employees</p>
              <p className="text-3xl font-bold mt-1">{totalEmployees}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              👥
            </div>
          </div>
        </div>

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

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Avg. per Branch</p>
              <p className="text-3xl font-bold mt-1">{avgEmployeesPerBranch}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              📊
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">Active Staff</p>
              <p className="text-3xl font-bold mt-1">{totalEmployees}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
              ⭐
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
                placeholder="Search by name, email, contact, or position..."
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
              <span className="absolute left-3 top-3 text-gray-400">🏪</span>
              <select
                value={selectedBranch}
                onChange={(e) => {
                  setSelectedBranch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full border-2 border-gray-200 rounded-xl p-3 pl-10 focus:outline-none focus:border-[#07a8a0] transition-all appearance-none bg-white"
              >
                <option value="all">All Branches</option>
                {branchOptions.map(branch => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
              <span className="absolute right-3 top-3 text-gray-400">▼</span>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-500">
          Found {filteredEmployees.length} employee{filteredEmployees.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Employees Table */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#07a8a0]"></div>
          <p className="mt-4 text-gray-500">Loading employees...</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Position
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Branch
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Location
                  </th>
                 </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {paginatedEmployees.length > 0 ? (
                  paginatedEmployees.map((emp, index) => (
                    <tr key={emp.id || index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] flex items-center justify-center text-white font-bold">
                            {emp.name?.charAt(0) || 'E'}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{emp.name}</p>
                            <p className="text-xs text-gray-400">ID: {emp.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">📞</span>
                          <span className="text-gray-700">{emp.contact}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">✉️</span>
                          <span className="text-gray-700 text-sm">{emp.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(emp.position)}`}>
                          {emp.position || 'Staff'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">🏪</span>
                          <span className="text-gray-700">{emp.branchName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">📍</span>
                          <span className="text-gray-700">{emp.branchLocation}</span>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="text-6xl mb-4">👥</div>
                      <p className="text-gray-500 font-medium">No employees found</p>
                      <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filter</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
              >
                ← Previous
              </button>
              <div className="flex gap-2">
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
              </div>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Export Button */}
      {filteredEmployees.length > 0 && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => {
              const csv = [
                ['Name', 'Contact', 'Email', 'Position', 'Branch', 'Location'],
                ...filteredEmployees.map(emp => [
                  emp.name,
                  emp.contact,
                  emp.email,
                  emp.position || 'Staff',
                  emp.branchName,
                  emp.branchLocation
                ])
              ].map(row => row.join(',')).join('\n');
              
              const blob = new Blob([csv], { type: 'text/csv' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'employees.csv';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            📥 Export to CSV
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;