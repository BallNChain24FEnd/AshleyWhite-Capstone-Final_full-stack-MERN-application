// bring in our routing component
import { Link } from "react-router-dom";

// bring in our authentication styles
import "../styles/Auth.css";

// create our reusable authentication layout
function AuthFormLayout({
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
export default AuthFormLayout;
