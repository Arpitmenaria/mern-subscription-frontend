import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../auth/auth";

const ProtectedRoute = ({ children, roles }) => {
  if (!isLoggedIn()) return <Navigate to="/" />;

  if (roles && !roles.includes(getRole())) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;
