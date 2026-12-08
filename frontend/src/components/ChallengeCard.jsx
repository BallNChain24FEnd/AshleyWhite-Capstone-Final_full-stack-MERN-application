// bring in our routing component
import { Link } from "react-router-dom";

// display an individual fashion challenge
function ChallengeCard({ challenge }) {
    return (
        <article className="card challenge-card">
            <div className="challenge-card-header">
                <p className="challenge-category">
                    {challenge.category}
                </p>

                <span
                    className={`challenge-status status-${challenge.status.toLowerCase()}`}
                >
                    {challenge.status}
                </span>
            </div>

            <h3>{challenge.title}</h3>

            <p className="challenge-description">
                {challenge.description}
            </p>

            <p className="challenge-fashion-type">
                {challenge.fashionType}
            </p>

            <div className="challenge-card-actions">
                <Link
                    to={`/dashboard/challenges/${challenge._id}`}
                    className="btn btn-secondary"
                >
                    Manage Challenge
                </Link>

                {challenge.status !== "Draft" && (
                    <Link
                        to={`/challenges/${challenge._id}`}
                        className="experience-link"
                    >
                        View Competition
                    </Link>
                )}
            </div>
        </article>
    );
}

export default ChallengeCard;
