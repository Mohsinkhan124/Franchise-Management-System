import React from 'react';

const ReviewsView = ({ branch }) => {
  if (!branch) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">No branch assigned to this manager.</p>
        <p className="text-sm text-gray-400">Please contact admin.</p>
      </div>
    );
  }

  const reviews = branch.reviews || [];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Customer Reviews - {branch.name}</h2>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
          Total Reviews: {reviews.length}
        </div>
      </div>

      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{review.userName}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-xl ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
          <p className="text-gray-500">Your branch hasn't received any reviews yet.</p>
          <p className="text-sm text-gray-400 mt-2">Reviews will appear here once customers submit them.</p>
        </div>
      )}
    </div>
  );
};

export default ReviewsView;