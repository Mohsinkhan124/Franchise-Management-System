import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const Auth_Route2 = () => {
  return localStorage.getItem("Register") ? <Outlet /> 
  : <Navigate to={"/"} />
}

export default Auth_Route2
