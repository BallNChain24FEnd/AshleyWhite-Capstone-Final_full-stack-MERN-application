// bring in our routing components
import { Navigate, Outlet, useLocation } from "react-router-dom";

// bring in our authentication hook
import useAuth from "../hooks/useAuth";

// protect our authenticated application routes
function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // wait for our authentication state
    if (loading) {
        return (
            <p className="loading" role="status">
                Restoring your session...
            </p>
        );
    }

    // redirect guests to our login page
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // display our protected routes
    return <Outlet />;
}

// make our protected route available to other files
export default ProtectedRoute;
