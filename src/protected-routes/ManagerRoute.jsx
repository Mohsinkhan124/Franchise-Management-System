import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

const ManagerRoute = () => {
  const [isManager, setIsManager] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    
    if (currentUser) {
      const user = JSON.parse(currentUser);
      if (user.role === "branch_manager") {
        setIsManager(true);
      } else {
        setIsManager(false);
      }
    } else {
      setIsManager(false);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return isManager ? <Outlet /> : <Navigate to="/" />;
};

export default ManagerRoute;