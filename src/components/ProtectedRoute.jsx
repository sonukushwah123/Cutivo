import { Navigate } from "react-router-dom";
import { getLoggedInUserId } from "../utility/Auth";

export default function ProtectedRoute({ children }) {
  return getLoggedInUserId() ? children : <Navigate to="/login" replace />;
}
