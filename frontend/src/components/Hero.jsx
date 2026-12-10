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

export default Hero;

// bring in Link from React Router

// create a reusable fashion experience card
function ExperienceCard({ experience }) {
    return (
        <article className="card experience-card">
            <img className="experience-photo" src={experience.image} alt="" loading="lazy" />
            <p className="experience-number">
                {experience.number}
            </p>

            <h3>{experience.title}</h3>

            <p className="experience-description">
                {experience.description}
            </p>

            <Link
                to={experience.path}
                className="experience-link"
            >
                {experience.linkText} &rarr;
            </Link>
        </article>
    );
}

export { ExperienceCard };
