// bring in React state and routing components
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

// bring in our navigation styles
import "../styles/Navbar.css";

// store our main navigation links
const navigationLinks = [
    { path: "/", label: "Home" },
    { path: "/brands", label: "Fashion Houses" },
    { path: "/challenges", label: "The Runway" },
    { path: "/dashboard", label: "The Atelier" }
];

// create our navigation component
function Navbar() {
    // keep track of our mobile menu
    const [menuOpen, setMenuOpen] = useState(false);

    // close our menu when a link is selected
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
            <div className="navbar-container container">
                {/* display our application name */}
                <Link
                    to="/"
                    className="navbar-brand"
                    onClick={closeMenu}
                >
                    Couture Culture
                    <span>The Global Fashion Experience</span>
                </Link>

                {/* open and close our mobile menu */}
                <button
                    type="button"
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    {menuOpen ? "Close" : "Menu"}
                </button>

                {/* display our navigation links */}
                <nav
                    id="main-navigation"
                    aria-label="Main navigation"
                    className={`navbar-menu ${menuOpen ? "open" : ""}`}
                >
                    <div className="navbar-links">
                        {navigationLinks.map(({ path, label }) => (
                            <NavLink
                                key={path}
                                to={path}
                                end={path === "/"}
                                onClick={closeMenu}
                            >
                                {label}
                            </NavLink>
                        ))}
                    </div>

                    {/* display our account links */}
                    <div className="navbar-account">
                        <NavLink to="/login" onClick={closeMenu}>
                            Sign In
                        </NavLink>

                        <NavLink
                            to="/register"
                            className="btn btn-secondary"
                            onClick={closeMenu}
                        >
                            Join the Culture
                        </NavLink>
                    </div>
                </nav>
            </div>
        </header>
    );
}

// make our navigation available to other files
export default Navbar;
