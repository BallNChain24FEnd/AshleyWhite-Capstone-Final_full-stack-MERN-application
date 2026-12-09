// bring in our React hook and routing hooks
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// bring in our authentication hook and reusable form components
import useAuth from "../hooks/useAuth";
import AuthFormLayout from "../components/AuthFormLayout";
import FormField from "../components/FormField";

// sign in to our fashion experience
function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // return our user to their requested page
    const from = location.state?.from;
    const pathname = from?.pathname;

    const allowedDestination =
        pathname === "/dashboard" ||
        pathname?.startsWith("/dashboard/") ||
        /^\/challenges\/[a-f0-9]{24}$/i.test(pathname || "");

    const destination = allowedDestination
        ? `${pathname}${from.search || ""}${from.hash || ""}`
        : "/dashboard";

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login({
                email: email.trim(),
                password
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
            description="Sign in to your Couture Culture experience."
            footerText="New to Couture Culture?"
            linkText="Join the Culture"
            linkTo="/register"
        >
            {error && (
                <p className="message message-error" role="alert">
                    {error}
                </p>
            )}

            {!error && location.state?.message && (
                <p className="message message-success" role="status">
                    {location.state.message}
                </p>
            )}

            {!error && from && (
                <p className="challenge-note">
                    {pathname?.startsWith("/challenges/")
                        ? "Please sign in to cast your vote."
                        : "Please sign in to access The Atelier."}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                />

                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                />

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                >
                    {submitting ? "Signing In..." : "Sign In"}
                </button>
            </form>
        </AuthFormLayout>
    );
}

export default Login;
