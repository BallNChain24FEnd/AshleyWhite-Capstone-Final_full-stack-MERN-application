// bring in Link from React Router
import { Link } from "react-router-dom";

// bring in our footer styles
import "../styles/Layout.css";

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

// make our footer available to other files
export default Footer;
