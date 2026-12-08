// bring in our routing components
import { Navigate, Outlet } from "react-router-dom";

// bring in our authentication hook
import useAuth from "../hooks/useAuth";

// restrict our guest-only routes
function GuestRoute() {
    const { isAuthenticated, loading } = useAuth();

    // wait for our authentication state
    if (loading) {
        return (
            <p className="loading" role="status">
                Restoring your session...
            </p>
        );
    }

    // redirect authenticated users to their dashboard
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

// make our guest route available to other files
export default GuestRoute;
