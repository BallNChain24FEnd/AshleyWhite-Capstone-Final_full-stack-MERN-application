// bring in Link from React Router
import { Link } from "react-router-dom";

// bring in our homepage components
import Hero from "../components/Hero";
import ExperienceCard from "../components/ExperienceCard";

// bring in our homepage content
import {
    experiences,
    featuredBrands,
    fashionTypes
} from "../data/homeContent";

// bring in our homepage styles
import "../styles/Home.css";

// create our home page
function Home() {
    return (
        <div className="home">
            <Hero />

            {/* introduce our main fashion experiences */}
            <section className="section home-section">
                <div className="container">
                    <p className="eyebrow">
                        Discover Your Experience
                    </p>

                    <h2 className="section-title">
                        The Couture Experience
                    </h2>

                    <div className="card-grid">
                        {experiences.map((experience) => (
                            <ExperienceCard
                                key={experience.number}
                                experience={experience}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* introduce our featured fashion houses */}
            <section className="section home-section featured-section">
                <div className="container">
                    <p className="eyebrow">Legends of Luxury</p>

                    <h2 className="section-title">
                        Iconic Fashion Houses
                    </h2>

                    <p className="section-description">
                        Ten iconic fashion houses. Generations of
                        craftsmanship. A lasting cultural legacy.
                    </p>

                    <div className="brand-showcase">
                        {featuredBrands.map((brand) => (
                            <Link
                                key={brand.slug}
                                to={`/brands/${brand.slug}`}
                                className="brand-name"
                            >
                                <img src={`/images/brands/${brand.slug}/contemporary.jpeg`} alt="" loading="lazy" />
                                <span>{brand.name}</span>
                            </Link>
                        ))}
                    </div>

                    <Link to="/brands" className="btn btn-secondary">
                        Explore All Fashion Houses
                    </Link>
                </div>
            </section>

            {/* celebrate inclusive fashion classifications */}
            <section className="section home-section">
                <div className="container">
                    <p className="eyebrow">
                        Style Beyond Boundaries
                    </p>

                    <h2 className="section-title">
                        Fashion Without Boundaries
                    </h2>

                    <p className="section-description">
                        Celebrating individuality, creativity,
                        and expression across fashion.
                    </p>

                    <div className="fashion-types">
                        {fashionTypes.map((type) => (
                            <span key={type} className="fashion-type">
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* invite visitors to join our community */}
            <section className="section home-section join-section">
                <div className="container">
                    <p className="eyebrow">Your Fashion Journey</p>

                    <h2 className="section-title">
                        Join the Culture
                    </h2>

                    <p className="section-description">
                        Become part of a community where fashion,
                        creativity, and culture come together.
                        Discover, create, and make your voice count.
                    </p>

                    <Link to="/register" className="btn btn-primary">
                        Create Your Account
                    </Link>
                </div>
            </section>
        </div>
    );
}

// make our home page available to other files
export default Home;
