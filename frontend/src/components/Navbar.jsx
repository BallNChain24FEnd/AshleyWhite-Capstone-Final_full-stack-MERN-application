// bring in our React hook and routing components
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

// bring in our authentication hook and styles
import useAuth from "../hooks/useAuth";
import "../styles/Layout.css";

// define our navigation links
const navigationLinks = [
    { path: "/", label: "Home" },
    { path: "/brands", label: "Fashion Houses" },
    { path: "/challenges", label: "The Runway" },
    { path: "/dashboard", label: "The Atelier" }
];

// create our responsive navigation
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, isAuthenticated, loading, logout } = useAuth();
    const navigate = useNavigate();

    const closeMenu = () => setMenuOpen(false);

    // sign out and return to our homepage
    function handleLogout() {
        logout();
        closeMenu();
        navigate("/", { replace: true });
    }

    return (
        <header className="navbar">
            <div className="navbar-container container">
                <Link
                    to="/"
                    className="navbar-brand"
                    onClick={closeMenu}
                >
                    Couture Culture
                    <span>The Global Fashion Experience</span>
                </Link>

                <button
                    type="button"
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    {menuOpen ? "Close" : "Menu"}
                </button>

                <nav
                    id="main-navigation"
                    aria-label="Main navigation"
                    className={`navbar-menu ${menuOpen ? "open" : ""}`}
                >
                    <div className="navbar-links">
                        {navigationLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === "/"}
                                onClick={closeMenu}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>

                    {/* display navigation based on authentication */}
                    <div className="navbar-account">
                        {loading ? (
                            <span className="navbar-user">
                                Restoring session...
                            </span>
                        ) : isAuthenticated ? (
                            <>
                                <span className="navbar-user">
                                    Welcome, {user.username}
                                </span>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={handleLogout}
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink
                                    to="/login"
                                    onClick={closeMenu}
                                >
                                    Sign In
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    className="btn btn-secondary"
                                    onClick={closeMenu}
                                >
                                    Join the Culture
                                </NavLink>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;

// bring in Link from React Router

// bring in our footer styles

// create our footer component
function Footer() {
    // get the current year
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container container">
                {/* display our application identity */}
                <Link to="/" className="footer-brand">
                    Couture Culture
                </Link>

                <p className="footer-tagline">
                    Heritage · Artistry · Culture
                </p>

                {/* display our footer navigation */}
                <nav
                    className="footer-links"
                    aria-label="Footer navigation"
                >
                    <Link to="/brands">Fashion Houses</Link>
                    <Link to="/challenges">The Runway</Link>
                    <Link to="/dashboard">The Atelier</Link>
                </nav>

                {/* display our copyright information */}
                <div className="footer-bottom">
                    <p>
                        &copy; {currentYear} Couture Culture
                    </p>

                    <p>
                        An independent educational fashion experience.
                        Not affiliated with the featured fashion houses.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export { Footer };
