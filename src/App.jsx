// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import SlidingLoginSignup from './pages/SlidingLoginSignup'
// import Home from './pages/Home'
// import ForgotPass from './pages/ForgotPass'
// import NotFound from './Err/NotFound'
// import Auth_Route from './protected-routes/Auth_Route'
// import Auth_Route2 from './protected-routes/Auth_Route2'
// import { ToastContainer } from 'react-toastify'

// const App = () => {
//   return (
//     <>
//       <Routes>
//         <Route element={<Auth_Route />}>
//             <Route path='/' element={<SlidingLoginSignup />}/>
//             <Route path='/forgot-password' element={<ForgotPass />}/>
//         </Route>

//         <Route element={<Auth_Route2 />}>
//             <Route path='/home' element={<Home />}/>
//         </Route>

//          <Route path="*" element={<NotFound />} />
//       </Routes>

//       <ToastContainer position="top-center" autoClose={2000} />
//     </>
//   )
// }

// export default App


// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import { ToastContainer } from 'react-toastify'
// import SlidingLoginSignup from './pages/SlidingLoginSignup'
// import ForgotPass from './pages/ForgotPass'
// import Auth_Route2 from './protected-routes/Auth_Route2'
// import AdminRoute from './protected-routes/AdminRoute'
// import AdminDashboard from './pages/admin/AdminDashboard'
// import ManagerRoute from './protected-routes/ManagerRoute'
// import ManagerDashboard from './pages/manager/ManagerDashboard'
// import NotFound from './Err/NotFound'
// import Auth_Route from './protected-routes/Auth_Route'
// import Home from './pages/Home'

// const App = () => {
//   return (
//     <>
//       <Routes>
//         {/* Public Routes (Not Logged In) */}
//         <Route element={<Auth_Route />}>
//             <Route path='/' element={<SlidingLoginSignup />}/>
//             <Route path='/forgot-password' element={<ForgotPass />}/>
//         </Route>

//         {/* User Routes (Logged In) */}
//         <Route element={<Auth_Route2 />}>
//             <Route path='/home' element={<Home />}/>
//         </Route>

//         {/* Admin Routes */}
//         <Route element={<AdminRoute />}>
//             <Route path='/admin/dashboard' element={<AdminDashboard />}/>
//             {/* Yahan aur admin routes add honge */}
//         </Route>

//         {/* Manager Routes */}
//         <Route element={<ManagerRoute />}>
//             <Route path='/manager/dashboard' element={<ManagerDashboard />}/>
//             {/* Yahan aur manager routes add honge */}
//         </Route>

//         {/* 404 Page */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>

//       <ToastContainer position="top-center" autoClose={2000} />
//     </>
//   )
// }

// export default App


import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import SlidingLoginSignup from './pages/SlidingLoginSignup'
import ForgotPass from './pages/ForgotPass'
import Auth_Route2 from './protected-routes/Auth_Route2'
import Home from './pages/Home'
import AdminRoute from './protected-routes/AdminRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManagerRoute from './protected-routes/ManagerRoute'
import ManagerDashboard from './pages/manager/ManagerDashboard'
import NotFound from './Err/NotFound'
import Auth_Route from './protected-routes/Auth_Route'
import OrderPlacement from './pages/OrderPlacement'  // ✅ Add
import ReviewSubmission from './pages/ReviewSubmission'  // ✅ Add

const App = () => {
  return (
    <>
      <Routes>
        {/* Public Routes (Not Logged In) */}
        <Route element={<Auth_Route />}>
            <Route path='/' element={<SlidingLoginSignup />}/>
            <Route path='/forgot-password' element={<ForgotPass />}/>
        </Route>

        {/* User Routes (Logged In) */}
        <Route element={<Auth_Route2 />}>
            <Route path='/home' element={<Home />}/>
            <Route path='/order' element={<OrderPlacement />}/>  {/* ✅ Add */}
            <Route path='/review' element={<ReviewSubmission />}/>  {/* ✅ Add */}
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
            <Route path='/admin/dashboard' element={<AdminDashboard />}/>
        </Route>

        {/* Manager Routes */}
        <Route element={<ManagerRoute />}>
            <Route path='/manager/dashboard' element={<ManagerDashboard />}/>
        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <ToastContainer position="top-center" autoClose={2000} />
    </>
  )
}

export default App