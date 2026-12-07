// bring in Link from React Router
import { Link } from "react-router-dom";

// create our page for invalid URLs
function NotFound() {
    return (
        <section className="welcome">
            <p className="eyebrow">Error 404</p>

            <h1>Page Not Found</h1>

            <p className="description">
                The page you are looking for could not be found.
            </p>

            <Link to="/" className="tagline">
                Return to Home
            </Link>
        </section>
    );
}

// make our page available to other files
export default NotFound;
