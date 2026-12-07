// bring in Link from React Router
import { Link } from "react-router-dom";

// create our homepage hero section
function Hero() {
    return (
        <section className="hero">
            <div className="hero-content container">
                <p className="eyebrow">
                    A Celebration of Global Fashion
                </p>

                <h1>
                    Where Fashion
                    <span>Meets Culture</span>
                </h1>

                <p className="hero-description">
                    Discover the heritage. Explore the artistry.
                    Define the moment.
                </p>

                <p className="hero-introduction">
                    Experience the world's most iconic fashion houses,
                    explore their cultural influence, and celebrate
                    fashion through creativity and competition.
                </p>

                {/* guide visitors to our main experiences */}
                <div className="hero-actions">
                    <Link to="/brands" className="btn btn-primary">
                        Explore Fashion Houses
                    </Link>

                    <Link
                        to="/challenges"
                        className="btn btn-secondary"
                    >
                        Enter the Runway
                    </Link>
                </div>
            </div>
        </section>
    );
}

// make our hero available to other files
export default Hero;
