// bring in our React hooks and navigation
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// bring in our authentication hook and components
import useAuth from "../hooks/useAuth";
import AuthFormLayout from "../components/AuthFormLayout";
import FormField from "../components/FormField";

// create our registration page
function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // update our controlled form fields
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    // validate and submit our registration form
    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!form.username.trim()) {
            setError("Please enter a username.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setSubmitting(true);

        try {
            await register({
                username: form.username.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password
            });

            navigate("/login", {
                replace: true,
                state: {
                    message: "Account created successfully. Please sign in."
                }
            });
        } catch (error) {
            setError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthFormLayout
            title="Join the Culture"
            description="Become part of our global fashion community."
            footerText="Already a member?"
            linkText="Sign In"
            linkTo="/login"
        >
            {error && (
                <p className="message message-error" role="alert">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <FormField
                    label="Username"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    autoComplete="username"
                />

                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                />

                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    minLength={8}
                />

                <FormField
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    minLength={8}
                />

                <button
                    type="submit"
                    className="btn btn-primary auth-submit"
                    disabled={submitting}
                >
                    {submitting ? "Creating Account..." : "Create Account"}
                </button>
            </form>
        </AuthFormLayout>
    );
}

// make our registration page available to other files
export default Register;
