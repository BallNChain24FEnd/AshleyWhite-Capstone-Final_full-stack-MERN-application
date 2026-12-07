// bring in Link from React Router
import { Link } from "react-router-dom";

// create a reusable page for upcoming features
function PlaceholderPage({ title, description }) {
    return (
        <section className="welcome">
            <p className="eyebrow">Couture Culture</p>

            <h1>{title}</h1>

            <p className="description">
                {description}
            </p>

            <p className="development-status">
                Coming Soon
            </p>

            <Link to="/" className="tagline">
                Return to Home
            </Link>
        </section>
    );
}

// make our page available to other files
export default PlaceholderPage;
