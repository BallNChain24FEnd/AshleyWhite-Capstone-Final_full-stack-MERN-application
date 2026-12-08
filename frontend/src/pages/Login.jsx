// bring in our React hooks and navigation
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// bring in our authentication hook and components
import useAuth from "../hooks/useAuth";
import AuthFormLayout from "../components/AuthFormLayout";
import FormField from "../components/FormField";

// create our login page
function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // retrieve our original protected page
    const from = location.state?.from;
    const pathname = from?.pathname;

    const destination =
        pathname === "/dashboard" ||
        pathname?.startsWith("/dashboard/")
            ? `${pathname}${from.search || ""}${from.hash || ""}`
            : "/dashboard";

    // update our controlled form fields
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    // submit our login credentials
    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login({
                email: form.email.trim().toLowerCase(),
                password: form.password
            });

            navigate(destination, { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthFormLayout
            title="Welcome Back"
            description="Your fashion journey continues."
            footerText="New to Couture Culture?"
            linkText="Register"
            linkTo="/register"
        >
            {from && !error && (
                <p className="message" role="status">
                    Please sign in to access The Atelier.
                </p>
            )}

            {location.state?.message && !error && (
                <p className="message message-success" role="status">
                    {location.state.message}
                </p>
            )}

            {error && (
                <p className="message message-error" role="alert">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="username"
                />

                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                />

                <button
                    type="submit"
                    className="btn btn-primary auth-submit"
                    disabled={submitting}
                >
                    {submitting ? "Signing In..." : "Sign In"}
                </button>
            </form>
        </AuthFormLayout>
    );
}

// make our login page available to other files
export default Login;
