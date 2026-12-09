import { Link } from "react-router-dom";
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

// make our layout available to other files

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

// make our form field available to other files
