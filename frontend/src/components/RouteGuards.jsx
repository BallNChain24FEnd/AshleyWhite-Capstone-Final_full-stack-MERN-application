import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Share authentication checks across our protected and guest routes.
function AuthRoute({ guest = false }) {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <p className="loading" role="status">
                Restoring your session...
            </p>
        );
    }

    if (guest && isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    if (!guest && !isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}

export function GuestRoute() {
    return <AuthRoute guest />;
}

export function ProtectedRoute() {
    return <AuthRoute />;
}
