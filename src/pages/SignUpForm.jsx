import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import auth from "../Config/firebase";

const SignUpForm = ({ buttonClasses, buttonForGFT }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [cfpass, setCfpass] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [role, setRole] = useState("");

  // Email/Password Signup
  const submitHandle = (e) => {
    e.preventDefault();

    if (loading) return; // prevent duplicate click
    if (!pass) {
      toast.error("Passwords do not match ❌", { autoClose: 3000, progressStyle: { backgroundColor: "green" } });
      return;
    }

    if (!role) {
    toast.error("Please select a role ❌");
    return;
  }


    setLoading(true);
    const toastId = toast.loading("Creating account... Please wait ⏳");
     createUserWithEmailAndPassword(auth, email, pass)
  .then((res) => {
    const Uid = res.user.uid;
    
    // Role ko localStorage mein save karo
    const userData = {
      uid: Uid,
      email: email,
      name: name,
      role: role
    };
    localStorage.setItem(`user_${Uid}`, JSON.stringify(userData));
    localStorage.setItem("currentUser", JSON.stringify(userData));
    localStorage.setItem("Register", Uid);
    
    toast.update(toastId, {
      render: "Account Created Successfully ✅",
      type: "success",
      isLoading: false,
      autoClose: 2000,
    });
    
    // Role ke hisaab se redirect
    setTimeout(() => {
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "branch_manager") {
        navigate("/manager/dashboard");
      } else {
        navigate("/home");
      }
    }, 1500);
  })
  };

  // Google Signup
 const googlelog = () => {
  if (loading) return;
  
  if (!role) {
    toast.error("Please select a role ❌");
    return;
  }
  
  setLoading(true);
  const toastId = toast.loading("Signing up with Google... ⏳");

  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then((res) => {
      const Uid = res.user.uid;
      
      const userData = {
        uid: Uid,
        email: res.user.email,
        name: res.user.displayName || name,
        role: role
      };
      localStorage.setItem(`user_${Uid}`, JSON.stringify(userData));
      localStorage.setItem("currentUser", JSON.stringify(userData));
      localStorage.setItem("Register", Uid);
      
      toast.update(toastId, {
        render: "Google Signup Successful ✅",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });
      
      setTimeout(() => {
        setLoading(false);
        if (role === "admin") {
          navigate("/admin/dashboard");
        } else if (role === "branch_manager") {
          navigate("/manager/dashboard");
        } else {
          navigate("/home");
        }
      }, 1500);
    })
    .catch((err) => {
      toast.update(toastId, {
        render: err.message,
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
      setTimeout(() => setLoading(false), 3000);
    });
};
  return (
    <div className="w-full bg-white rounded-lg shadow-xl md:mt-0 sm:max-w-md xl:p-0 border border-gray-100">
      <div className="px-6 py-4 md:p-6 space-y-0 md:space-y-7 sm:p-8">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-backgroundColor md:text-2xl text-center">
          Create Account
          <p className="text-sm font-normal text-gray-500 mt-1">
            Sign up to get started
          </p>
        </h1>

        <form className="space-y-5 mt-2 md:space-y-6" action="#" onSubmit={submitHandle}>
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-3 md:gap-6">
            {/* Name */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                className="bg-[#ddf2d5] outline-none border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-brightColor focus:border-cyan-500 block w-full pl-10 p-2 md:p-3  md:pl-10  transition-all duration-200 shadow-sm"
                placeholder="Full name"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <input
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#ddf2d5] outline-none border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-brightColor focus:border-cyan-500 block w-full pl-10 p-2 md:p-3 md:pl-10  transition-all duration-200 shadow-sm"
                placeholder="Email address"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
   <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-500"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </div>
            
  <input
  type={show ? "text" : "password"}
  name="password"
  id="password"
  onChange={(e) => setPass(e.target.value)}
  className="bg-[#ddf2d5] outline-none border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-brightColor focus:border-cyan-500 block w-full pl-10 p-2 md:p-3  md:pl-10  transition-all duration-200 shadow-sm"
  placeholder="Password"
  required
/>


  {/* Eye toggle button */}
  <div
    className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-500"
    onClick={() => setShow(!show)}
  >
    {show ? (
      // EyeOff icon SVG (password visible)
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10a9.953 9.953 0 011.35-4.925M6.94 6.94l10.12 10.12M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ) : (
      // Eye icon SVG (password hidden)
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    )}
  </div>
</div>

            {/* Confirm Password */}
            {/* Role Selection */}
<div className="relative">
  <select
    value={role}
    onChange={(e) => setRole(e.target.value)}
    className="bg-[#ddf2d5] outline-none border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-brightColor focus:border-cyan-500 block w-full pl-10 p-2 md:p-3 transition-all duration-200 shadow-sm"
    required
  >
    <option value="">Select Role</option>
    <option value="admin">Admin (Head Office)</option>
    <option value="branch_manager">Branch Manager</option>
    <option value="user">User (Customer)</option>
  </select>
</div>
          </div>

          {/* Terms */}
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                className="w-4 h-4 accent-sky-500 cursor-pointer rounded bg-white border border-gray-300"
                required/>

            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="terms" className="text-gray-500 hover:text-gray-700 cursor-pointer">
                I agree to the <a href="#" className="text-cyan-700 hover:text-cyan-800 font-medium">Terms of Service</a> and <a href="#" className="text-cyan-700 hover:text-cyan-800 font-medium">Privacy Policy</a>
              </label>
            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className={`${buttonClasses} ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
          >
            {loading ? "Please wait..." : "Create Account"}
          </button>
        </form>

        {/* Social Signup */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or sign up with</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button type="button" onClick={googlelog} className={`${buttonForGFT} cursor-pointer`}>
            {/* Google SVG */}
            <svg
              className="h-5 w-5"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
            </svg>
          </button>
          <button type="button" className={`${buttonForGFT} cursor-pointer`}>
            {/* Facebook SVG */}
            <svg
              className="h-5 w-5"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button type="button" className={buttonForGFT}>
            {/* Twitter SVG */}
            <svg
              className="h-5 w-5"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z" />
            </svg>
          </button>
        </div>

        <p className="text-sm text-center text-gray-600 mt-2 border-t border-gray-100 pt-4">
          Already have an account? <span className="text-cyan-700 font-semibold cursor-pointer">Sign in</span>
        </p>
      </div>
    </div>
  );
};

export default SignUpForm;
