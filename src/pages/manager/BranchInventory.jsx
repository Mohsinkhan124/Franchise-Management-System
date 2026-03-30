import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editBranch } from '../../redux/branchesSlice';
import { toast } from 'react-toastify';

const BranchInventory = ({ branch, onUpdate }) => {
  const dispatch = useDispatch();
  const [inventory, setInventory] = useState(branch?.inventory || {});
  const [isEditing, setIsEditing] = useState(false);

  const inventoryItems = ['chicken', 'beef', 'mutton', 'bread', 'fries', 'drinks'];
  const itemLabels = {
    chicken: 'Chicken (kg)',
    beef: 'Beef (kg)',
    mutton: 'Mutton (kg)',
    bread: 'Bread (pcs)',
    fries: 'Fries (kg)',
    drinks: 'Drinks (bottles)'
  };

  const handleUpdateInventory = async () => {
    const updatedBranch = {
      ...branch,
      inventory: inventory
    };
    
    await dispatch(editBranch({ id: branch.id, branch: updatedBranch }));
    toast.success('Inventory updated successfully!');
    setIsEditing(false);
    onUpdate();
  };

  const updateInventoryItem = (item, value) => {
    setInventory({
      ...inventory,
      [item]: parseInt(value) || 0
    });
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
        <h2 className="text-2xl font-bold">Branch Inventory - {branch.name}</h2>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Edit Inventory
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdateInventory}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          {inventoryItems.map((item) => (
            <div key={item} className="border rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {itemLabels[item]}
              </label>
              {isEditing ? (
                <input
                  type="number"
                  value={inventory[item] || 0}
                  onChange={(e) => updateInventoryItem(item, e.target.value)}
                  className="w-full border rounded-lg p-2"
                />
              ) : (
                <p className="text-2xl font-bold text-green-600">
                  {inventory[item] || 0}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          ⚠️ Note: Low stock alert will appear when inventory falls below 10 units.
        </p>
      </div>
    </div>
  );
};

export default BranchInventory;