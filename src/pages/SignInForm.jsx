import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "../Config/firebase";
import { toast } from "react-toastify"; 
import { useEffect } from "react";

const SignInForm = ({ buttonClasses, buttonForGFT }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
   const [show, setShow] = useState(false);


//   const SubmitLogin = (e) => {
//   e.preventDefault();

//   if (loading) return;
//   setLoading(true);

//   const toastId = toast.loading("Signing in... Please wait ⏳");

//   signInWithEmailAndPassword(auth, email, pass)
//     .then((res) => {
//       const Uid =  res.user.uid;
//         localStorage.setItem("Register", Uid);
//       toast.update(toastId, {
//         render: "Login Successful ✅",
//         type: "success",
//         isLoading: false,
//         autoClose: 2000,
//         progressStyle: { background: "green" },
//       });
//         navigate("/home");
//     })
//     .catch((err) => {
//       toast.update(toastId, {
//         render: err.message,
//         type: "error",
//         isLoading: false,
//         autoClose: 3000,
//          progressStyle: { backgroundColor: "green", height: "5px" }, // green bar
//       });

//       // wait for toast autoClose before enabling button
//       setTimeout(() => {
//         setLoading(false);
//       }, 3000); // same as autoClose
//     });
// };

const SubmitLogin = (e) => {
  e.preventDefault();

  if (loading) return;
  setLoading(true);

  const toastId = toast.loading("Signing in... Please wait ⏳");

  signInWithEmailAndPassword(auth, email, pass)
    .then((res) => {
      const Uid = res.user.uid;
      
      // LocalStorage se user ka role check karo
      const userData = localStorage.getItem(`user_${Uid}`);
      
      if (userData) {
        const parsed = JSON.parse(userData);
        const role = parsed.role;
        
        toast.update(toastId, {
          render: "Login Successful ✅",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
        
        localStorage.setItem("currentUser", JSON.stringify(parsed));
        localStorage.setItem("Register", Uid);
        
        // Role ke hisaab se redirect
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
        
      } else {
        // Agar localStorage mein data nahi hai (old user)
        toast.update(toastId, {
          render: "User role not found. Please signup again.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        setTimeout(() => {
          setLoading(false);
        }, 3000);
      }
    })
    .catch((err) => {
      toast.update(toastId, {
        render: err.message,
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
      setTimeout(() => {
        setLoading(false);
      }, 3000);
    });
};

  // Google firebase
//   const googlelog = () => {
//     const toastId = toast.loading("Signing in with Google... ⏳");
//     try {
//       const provider = new GoogleAuthProvider();

//       signInWithPopup(auth, provider)
//         .then((res) => {
//           const Uid = res.user.uid;
//           localStorage.setItem("Register", Uid);
//           toast.update(toastId, {
//             render: "Google Login Successful ✅",
//             type: "success",
//             isLoading: false,
//             autoClose: 2000,
//           });

//           navigate("/home");
//         })
//         .catch((err) => {
//           toast.update(toastId, {
//             render: err.message,
//             type: "error",
//             isLoading: false,
//             autoClose: 3000,
//           });
//         })
//     } catch (error) {
//       console.log(error.message);
//     }
//   }

const googlelog = () => {
  if (loading) return;
  setLoading(true);
  
  const toastId = toast.loading("Signing in with Google... ⏳");
  
  try {
    const provider = new GoogleAuthProvider();

    signInWithPopup(auth, provider)
      .then((res) => {
        const Uid = res.user.uid;
        
        // LocalStorage se user ka role check karo
        const userData = localStorage.getItem(`user_${Uid}`);
        
        if (userData) {
          const parsed = JSON.parse(userData);
          const role = parsed.role;
          
          toast.update(toastId, {
            render: "Google Login Successful ✅",
            type: "success",
            isLoading: false,
            autoClose: 2000,
          });
          
          localStorage.setItem("currentUser", JSON.stringify(parsed));
          localStorage.setItem("Register", Uid);
          
          // Role ke hisaab se redirect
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
          
        } else {
          toast.update(toastId, {
            render: "User role not found. Please signup first.",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
          setTimeout(() => {
            setLoading(false);
          }, 3000);
        }
      })
      .catch((err) => {
        toast.update(toastId, {
          render: err.message,
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        setLoading(false);
      });
  } catch (error) {
    console.log(error.message);
    setLoading(false);
  }
};

  return (
    <div className="w-full bg-white rounded-lg shadow-xl md:mt-0 sm:max-w-md xl:p-0 border border-gray-100">
      <div className="p-6 space-y-6 md:space-y-7 sm:p-8">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-backgroundColor md:text-2xl text-center">
          Welcome Back
          <p className="text-sm font-normal text-gray-500 mt-1">
            Sign in to your account
          </p>
        </h1>

        <form className="space-y-5 md:space-y-6" action="#" onSubmit={SubmitLogin}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-500"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
            </div>
            <input
              type="email"
              name="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#ddf2d5] border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-brightColor focus:border-cyan-500 block w-full pl-10 p-3 transition-all duration-200 shadow-sm"
              placeholder="Email address"
              required
            />
          </div>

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
  className="bg-[#d5f2d5] border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:border-cyan-500 block w-full pl-10 pr-10 p-3 transition-all duration-200 shadow-sm"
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


          <div className="flex items-center justify-between">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="remember"
                  aria-describedby="remember"
                  type="checkbox"
                  className="w-4 h-4 rounded bg-gray-50 cursor-pointer"
                />
              </div>
              <div className="ml-3 text-sm">
                <label
                  htmlFor="remember"
                  className="text-gray-500  cursor-pointer"
                >
                  Remember me
                </label>
              </div>
            </div>
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-cyan-700 hover:underline transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <button
  type="submit"
  disabled={loading}
  className={`${buttonClasses} ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
>
  {loading ? "Please wait..." : "Sign in"}
</button>

        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">
              Or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {/* Google */}
          <button type="button" onClick={googlelog} className={buttonForGFT}>
            <svg
              className="h-5 w-5"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
            </svg>
          </button>

          {/* Facebook */}
          <button type="button" className={buttonForGFT}>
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

          {/* Twitter/X */}
          <button type="button" className={buttonForGFT}>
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

        <p className="text-sm text-center text-gray-600 mt-4 border-t border-gray-100 pt-4">
          If you don&apos;t have an account, Do <span className="text-cyan-700 font-semibold cursor-pointer">Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default SignInForm;