// bring in our React hook and routing components
import { useState } from "react";
import {
    Link,
    useParams,
    useNavigate,
    useLocation
} from "react-router-dom";

// bring in our custom hooks and reusable form
import useChallenge from "../hooks/useChallenge";
import useChallengeActions from "../hooks/useChallengeActions";
import ChallengeForm from "../components/ChallengeForm";
import "../styles/Challenge.css";

// manage an individual fashion challenge
function ManageChallenge() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const {
        challenge,
        setChallenge,
        loading,
        error,
        retry
    } = useChallenge(id);

    const {
        updateChallenge,
        deleteChallenge,
        submitting,
        error: actionError
    } = useChallengeActions();

    const [message, setMessage] = useState(
        location.state?.message || ""
    );

    // update our existing challenge
    async function handleUpdate(values) {
        setMessage("");

        const data = await updateChallenge(id, values);

        if (data?.challenge) {
            setChallenge(data.challenge);
            setMessage("Challenge updated successfully.");
        }
    }

    // confirm before deleting our challenge
    async function handleDelete() {
        const confirmed = window.confirm(
            "Are you sure you want to delete this challenge?"
        );

        if (!confirmed) return;

        setMessage("");

        const data = await deleteChallenge(id);

        if (data) {
            navigate("/dashboard", { replace: true });
        }
    }

    return (
        <section className="challenge-page section">
            <div className="container challenge-container">
                <Link to="/dashboard" className="challenge-back">
                    Back to The Atelier
                </Link>

                {loading ? (
                    <p className="loading" role="status">
                        Loading your challenge...
                    </p>
                ) : error ? (
                    <div className="challenge-error">
                        <p className="message message-error" role="alert">
                            {error}
                        </p>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={retry}
                        >
                            Try Again
                        </button>
                    </div>
                ) : challenge && (
                    <>
                        <header className="challenge-page-header">
                            <p className="eyebrow">Manage Challenge</p>

                            <h1>{challenge.title}</h1>

                            <div className="challenge-details">
                                <span>{challenge.category}</span>
                                <span>{challenge.fashionType}</span>

                                <span className={`challenge-status status-${challenge.status.toLowerCase()}`}>
                                    {challenge.status}
                                </span>
                            </div>
                        </header>

                        {message && !actionError && (
                            <p className="message message-success" role="status">
                                {message}
                            </p>
                        )}

                        {actionError && (
                            <p className="message message-error" role="alert">
                                {actionError}
                            </p>
                        )}

                        <div className="card challenge-form-card">
                            <h2>Challenge Details</h2>

                            {challenge.status === "Draft" ? (
                                <ChallengeForm
                                    key={`${challenge._id}-${challenge.updatedAt}`}
                                    initialValues={challenge}
                                    onSubmit={handleUpdate}
                                    submitting={submitting}
                                    submitLabel="Save Changes"
                                />
                            ) : (
                                <>
                                    <p>{challenge.description}</p>

                                    <p className="challenge-note">
                                        Published and closed challenges
                                        cannot be edited or deleted.
                                    </p>

                                    <Link
                                        to={`/challenges/${id}`}
                                        className="btn btn-secondary"
                                    >
                                        View Competition
                                    </Link>
                                </>
                            )}
                        </div>

                        <section className="card challenge-entry-section">
                            <h2>Fashion Entries</h2>

                            <p className="challenge-note">
                                Fashion entry management is coming soon.
                            </p>
                        </section>

                        {challenge.status === "Draft" && (
                            <section className="card challenge-danger">
                                <h2>Delete Challenge</h2>

                                <p>
                                    Permanently remove this draft challenge.
                                    Associated entries must be removed first.
                                </p>

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={handleDelete}
                                    disabled={submitting}
                                >
                                    Delete Challenge
                                </button>
                            </section>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}

export default ManageChallenge;
