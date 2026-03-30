import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import auth from '../Config/firebase';

const ForgotPass = () => {
    const [email, setEmail] = useState("");
  const [message, setMessage] = useState(""); // success message
  const [error, setError] = useState(""); // error message
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    if (!email) {
      setError("Please enter your email.");
      setLoading(false);
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage(
        "If this email exists, a reset link has been sent to your inbox."
      );
    } catch (err) {
      console.log(err.message);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-20 bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold text-center mb-4">Forgot Password</h2>
      <p className="text-sm text-gray-500 text-center mb-6">
        Enter your email and we'll send you a password reset link.
      </p>

      <form onSubmit={handleReset} className="space-y-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-brightColor focus:ring-brightColor"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brightColor text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>

      {message && (
        <p className="mt-4 text-green-600 text-center font-medium">{message}</p>
      )}
      {error && (
        <p className="mt-4 text-red-600 text-center font-medium">{error}</p>
      )}
    </div>
  )
}

export default ForgotPass;
