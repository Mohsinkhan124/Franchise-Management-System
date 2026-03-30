import React from "react";
import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <div className="text-[#07a8a0] text-9xl font-bold mb-2">404</div>
          <div className="h-1 w-20 bg-[#07a8a0] mx-auto rounded-full"></div>
        </div>

        {/* Error Message */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-6xl mb-4">🔍</div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Page Not Found
          </h1>
          
          <p className="text-gray-500 mb-2">
            Oops! Lagta hai aap ghalat page par aa gaye.
          </p>
          
          <p className="text-gray-400 text-sm mb-6">
            The page you are looking for doesn't exist or has been moved.
          </p>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              to="/"
              className="block w-full bg-[#07a8a0] hover:bg-[#05968f] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Go to Homepage
            </Link>
            
            <button
              onClick={() => navigate(-1)}
              className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Go Back
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-6">
          © 2024 Foodie Franchise. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default NotFound;