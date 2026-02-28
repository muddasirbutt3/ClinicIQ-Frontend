import { Navigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext/UserProvider";

export function PrivateRoute({ children, isPrivate = true }) {
  const { auth } = useUserContext();

  if (isPrivate && !auth.isLogin) {
    return <Navigate to="/login" replace />;
  }

  if (!isPrivate && auth.isLogin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
