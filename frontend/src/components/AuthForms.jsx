import useAuth from "../hooks/useAuth";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import "../styles/Auth.css";

// bring in our routing component

// bring in our authentication styles

// create our reusable authentication layout
export function AuthFormLayout({
    title,
    description,
    footerText,
    linkText,
    linkTo,
    children
}) {
    return (
        <section className="auth-page">
            <div className="auth-card">
                <header className="auth-header">
                    <p className="eyebrow">
                        The Global Fashion Experience
                    </p>

                    <h1>{title}</h1>
                    <p className="auth-description">{description}</p>
                </header>

                {/* display our authentication form */}
                {children}

                <footer className="auth-footer">
                    <p>
                        {footerText}{" "}
                        <Link to={linkTo}>{linkText}</Link>
                    </p>
                </footer>
            </div>
        </section>
    );
}

// create our reusable form field
export function FormField({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    autoComplete,
    minLength,
    required = true
}) {
    return (
        <div className="form-group">
            <label htmlFor={name} className="form-label">
                {label}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete={autoComplete}
                minLength={minLength}
                required={required}
                className="form-control"
            />
        </div>
    );
}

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
