import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { fetchBranches } from '../redux/branchesSlice';
import { updateBranch } from '../services/api';

const ReviewSubmission = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // ✅ Safety: Default values
  const { items: branches, loading: branchesLoading } = useSelector((state) => state.branches || { items: [], loading: false });
  const currentUser = localStorage.getItem('currentUser');
  const userData = currentUser ? JSON.parse(currentUser) : null;
  
  const [formData, setFormData] = useState({
    branchId: '',
    rating: 0,
    comment: '',
    hoverRating: 0
  });
  
  const [loading, setLoading] = useState(false);
  const [selectedBranchName, setSelectedBranchName] = useState('');

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  const handleBranchChange = (e) => {
    const branchId = e.target.value;
    const branch = branches.find(b => b.id === branchId);
    setSelectedBranchName(branch ? `${branch.name} - ${branch.location}` : '');
    setFormData({ ...formData, branchId });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Review submit clicked");
    
    // Validation
    if (!formData.branchId) {
      toast.error('Please select a branch 🏪');
      return;
    }
    
    if (formData.rating === 0) {
      toast.error('Please select a rating ⭐');
      return;
    }
    
    if (!formData.comment.trim()) {
      toast.error('Please write your review 📝');
      return;
    }
    
    setLoading(true);
    
    try {
      // Find branch
      const selectedBranch = branches.find(b => b.id === formData.branchId);
      
      if (!selectedBranch) {
        toast.error('Branch not found');
        setLoading(false);
        return;
      }
      
      // Create new review with unique ID
      const newReviewId = Date.now().toString();
      const newReview = {
        id: newReviewId,
        userId: userData?.uid || 'guest',
        userName: userData?.name || userData?.email?.split('@')[0] || 'Anonymous',
        userEmail: userData?.email || '',
        rating: parseInt(formData.rating),
        comment: formData.comment,
        date: new Date().toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      };
      
      // ✅ Get existing reviews (object format for Firebase)
      let currentReviews = selectedBranch.reviews || {};
      
      // Add new review with ID as key
      currentReviews[newReviewId] = newReview;
      
      // Update branch in Firebase
      const updatedBranch = {
        ...selectedBranch,
        reviews: currentReviews
      };
      
      await updateBranch(formData.branchId, updatedBranch);
      
      // Refresh branches in Redux
      dispatch(fetchBranches());
      
      console.log("Review saved to Firebase:", newReview);
      
      // Success toast
      toast.success('🎉 Thank you for your review!');
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/home');
      }, 2000);
      
    } catch (error) {
      console.error("Error saving review:", error);
      toast.error('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  const getRatingText = (rating) => {
    switch(rating) {
      case 1: return "Poor";
      case 2: return "Fair";
      case 3: return "Good";
      case 4: return "Very Good";
      case 5: return "Excellent!";
      default: return "Select rating";
    }
  };

  const ratingEmojis = {
    1: "😞",
    2: "😐",
    3: "🙂",
    4: "😊",
    5: "🤩"
  };

  // Safe branches array
  const safeBranches = branches && Array.isArray(branches) ? branches : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Back Button */}
        <button
          onClick={() => navigate('/home')}
          className="group mb-6 flex items-center gap-2 text-[#07a8a0] hover:text-[#05968f] transition-colors"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#07a8a0] to-[#05968f] p-8 text-white text-center">
            <div className="text-5xl mb-3">📝✨</div>
            <h1 className="text-3xl font-bold mb-2">Share Your Experience</h1>
            <p className="text-white/80">Your feedback helps us serve you better</p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* User Info */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] flex items-center justify-center text-white text-xl font-bold">
                {userData?.name?.charAt(0) || userData?.email?.charAt(0) || 'U'}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{userData?.name || 'Guest User'}</p>
                <p className="text-sm text-gray-500">{userData?.email || 'No email provided'}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Branch Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Branch 🏪
                </label>
                <select
                  value={formData.branchId}
                  onChange={handleBranchChange}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#07a8a0] transition-all bg-white"
                  required
                >
                  <option value="">Choose a branch</option>
                  {safeBranches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name} - {branch.location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating Section */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Rate Your Experience ⭐
                </label>
                <div className="bg-gray-50 rounded-xl p-6 text-center">
                  <div className="flex justify-center gap-3 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        onMouseEnter={() => setFormData({ ...formData, hoverRating: star })}
                        onMouseLeave={() => setFormData({ ...formData, hoverRating: 0 })}
                        className="transform transition-all duration-200 hover:scale-125 focus:outline-none"
                      >
                        <span className={`text-5xl transition-all ${
                          star <= (formData.hoverRating || formData.rating) 
                            ? 'text-yellow-400 drop-shadow-lg' 
                            : 'text-gray-300'
                        }`}>
                          ★
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <p className="text-xl font-semibold text-[#07a8a0]">
                      {formData.rating > 0 && (
                        <span>
                          {ratingEmojis[formData.rating]} {getRatingText(formData.rating)}
                        </span>
                      )}
                      {formData.rating === 0 && 'Tap a star to rate'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Review 📝
                </label>
                <textarea
                  rows="5"
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#07a8a0] transition-all resize-none"
                  placeholder="Tell us about your experience..."
                />
                <p className="text-xs text-gray-400 mt-2">
                  {formData.comment.length}/500 characters
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#07a8a0] to-[#05968f] text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : '✨ Submit Review ✨'}
              </button>
            </form>

            {/* Trust Badges */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex justify-center gap-6 text-center">
                <div><div className="text-2xl mb-1">⭐</div><p className="text-xs text-gray-500">100% Genuine</p></div>
                <div><div className="text-2xl mb-1">🔒</div><p className="text-xs text-gray-500">Secure</p></div>
                <div><div className="text-2xl mb-1">🚀</div><p className="text-xs text-gray-500">Instant</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmission;