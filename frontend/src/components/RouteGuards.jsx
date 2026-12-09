import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// bring in our routing components

// bring in our authentication hook

// restrict our guest-only routes
export function GuestRoute() {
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

// bring in our routing components

// bring in our authentication hook

// protect our authenticated application routes
export function ProtectedRoute() {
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
