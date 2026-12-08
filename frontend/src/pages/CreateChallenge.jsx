// bring in our routing components
import { Link, useNavigate } from "react-router-dom";

// bring in our custom hook and reusable form
import useChallengeActions from "../hooks/useChallengeActions";
import ChallengeForm from "../components/ChallengeForm";
import "../styles/Challenge.css";

// create our challenge creation page
function CreateChallenge() {
    const navigate = useNavigate();

    const {
        createChallenge,
        submitting,
        error
    } = useChallengeActions();

    // create our challenge and open its management page
    async function handleCreate(values) {
        const data = await createChallenge(values);

        if (data?.challenge?._id) {
            navigate(
                `/dashboard/challenges/${data.challenge._id}`,
                {
                    replace: true,
                    state: {
                        message: "Challenge created successfully."
                    }
                }
            );
        }
    }

    return (
        <section className="challenge-page section">
            <div className="container challenge-container">
                <Link to="/dashboard" className="challenge-back">
                    Back to The Atelier
                </Link>

                <header className="challenge-page-header">
                    <p className="eyebrow">The Creative Atelier</p>

                    <h1>Create a Challenge</h1>

                    <p>
                        Bring your next fashion competition to life.
                    </p>
                </header>

                <div className="card challenge-form-card">
                    {error && (
                        <p className="message message-error" role="alert">
                            {error}
                        </p>
                    )}

                    <ChallengeForm
                        onSubmit={handleCreate}
                        submitting={submitting}
                    />
                </div>
            </div>
        </section>
    );
}

export default CreateChallenge;
