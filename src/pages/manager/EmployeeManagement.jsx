import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editBranch } from '../../redux/branchesSlice';
import { toast } from 'react-toastify';

const EmployeeManagement = ({ branch, onUpdate }) => {
  const dispatch = useDispatch();
  const [employees, setEmployees] = useState(branch?.employees || []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    position: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let updatedEmployees;
    if (editingEmployee) {
      updatedEmployees = employees.map(emp =>
        emp.id === editingEmployee.id ? { ...formData, id: emp.id } : emp
      );
      toast.success('Employee updated successfully!');
    } else {
      const newEmployee = {
        ...formData,
        id: Date.now()
      };
      updatedEmployees = [...employees, newEmployee];
      toast.success('Employee added successfully!');
    }

    const updatedBranch = {
      ...branch,
      employees: updatedEmployees
    };
    
    await dispatch(editBranch({ id: branch.id, branch: updatedBranch }));
    setEmployees(updatedEmployees);
    setIsModalOpen(false);
    setEditingEmployee(null);
    setFormData({ name: '', contact: '', email: '', position: '' });
    onUpdate();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      const updatedEmployees = employees.filter(emp => emp.id !== id);
      const updatedBranch = {
        ...branch,
        employees: updatedEmployees
      };
      
      await dispatch(editBranch({ id: branch.id, branch: updatedBranch }));
      setEmployees(updatedEmployees);
      toast.success('Employee deleted successfully!');
      onUpdate();
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      contact: employee.contact,
      email: employee.email,
      position: employee.position || ''
    });
    setIsModalOpen(true);
  };

  if (!branch) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">No branch assigned to this manager.</p>
        <p className="text-sm text-gray-400">Please contact admin.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Employee Management - {branch.name}</h2>
        <button
          onClick={() => {
            setEditingEmployee(null);
            setFormData({ name: '', contact: '', email: '', position: '' });
            setIsModalOpen(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Employee
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{emp.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{emp.contact}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{emp.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{emp.position || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                  No employees found. Click "Add Employee" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit Employee */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-xl font-bold mb-4">
              {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
            </h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border rounded-lg p-2 mb-3"
                required
              />
              <input
                type="tel"
                placeholder="Contact Number"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="w-full border rounded-lg p-2 mb-3"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border rounded-lg p-2 mb-3"
                required
              />
              <input
                type="text"
                placeholder="Position (e.g., Cashier, Cook, Manager)"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full border rounded-lg p-2 mb-3"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  {editingEmployee ? 'Update' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;