// import { Navigate } from "react-router-dom";

// export function ProtectedRoute({ children }) {

//   const isLoggedIn = document.cookie.includes("token");

//   if (!isLoggedIn) {
//     return <Navigate to="/signin" replace />;
//   }

//   return children;
// }

import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";

export function ProtectedRoute({ children }) {

  const [isAuth, setIsAuth] = useState(null);
  const { backendUrl } = useContext(AppContext);

  useEffect(() => {

    const checkAuth = async () => {
      try {

        await axios.get(`${backendUrl}/api/v1/data`, {
          withCredentials: true
        });

        setIsAuth(true);

      } catch (error) {

        setIsAuth(false);

      }
    };

    checkAuth();

  }, []);

  if (isAuth === null) {
    return <div>Loading...</div>;
  }

  if (!isAuth) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}