import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOffers, createOffer, editOffer, removeOffer } from '../../redux/offersSlice';
import { toast } from 'react-toastify';

const OffersManagement = () => {
  const dispatch = useDispatch();
  const { items: offers, loading } = useSelector((state) => state.offers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    discount: '',
    validUntil: ''
  });

  useEffect(() => {
    dispatch(fetchOffers());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const offerData = {
      ...formData,
      discount: Number(formData.discount)
    };

    if (editingOffer) {
      await dispatch(editOffer({ id: editingOffer.id, offer: offerData }));
      toast.success('Offer updated successfully!');
    } else {
      await dispatch(createOffer(offerData));
      toast.success('Offer added successfully!');
    }

    setIsModalOpen(false);
    setEditingOffer(null);
    setFormData({ name: '', discount: '', validUntil: '' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this offer?')) {
      await dispatch(removeOffer(id));
      toast.success('Offer deleted successfully!');
    }
  };

  const handleEdit = (offer) => {
    setEditingOffer(offer);
    setFormData({
      name: offer.name,
      discount: offer.discount,
      validUntil: offer.validUntil
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Offers & Discounts</h2>
        <button
          onClick={() => {
            setEditingOffer(null);
            setFormData({ name: '', discount: '', validUntil: '' });
            setIsModalOpen(true);
          }}
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
        >
          Add Offer
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg overflow-hidden">
              <div className="p-6 text-white">
                <h3 className="text-xl font-bold mb-2">{offer.name}</h3>
                <p className="text-3xl font-bold mb-2">{offer.discount}% OFF</p>
                <p className="text-sm opacity-90">Valid until: {offer.validUntil || 'Ongoing'}</p>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(offer)}
                    className="flex-1 bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(offer.id)}
                    className="flex-1 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {offers.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-500">
              No offers available. Click "Add Offer" to create one.
            </div>
          )}
        </div>
      )}

      {/* Modal for Add/Edit Offer */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-xl font-bold mb-4">
              {editingOffer ? 'Edit Offer' : 'Add New Offer'}
            </h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Offer Name (e.g., Summer Sale)"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border rounded-lg p-2 mb-3"
                required
              />
              <input
                type="number"
                placeholder="Discount Percentage (%)"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                className="w-full border rounded-lg p-2 mb-3"
                required
              />
              <input
                type="date"
                placeholder="Valid Until"
                value={formData.validUntil}
                onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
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
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                >
                  {editingOffer ? 'Update' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OffersManagement;