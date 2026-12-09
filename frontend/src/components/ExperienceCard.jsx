// bring in Link from React Router
import { Link } from "react-router-dom";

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

// make our experience card available to other files
export default ExperienceCard;
