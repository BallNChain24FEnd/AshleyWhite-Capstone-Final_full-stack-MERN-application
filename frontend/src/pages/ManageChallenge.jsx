// bring in our React hook and routing components
import { useState } from "react";
import {
    Link, useParams, useNavigate, useLocation
} from "react-router-dom";

// bring in our hooks, components and API service
import useChallenge from "../hooks/useChallenge";
import useChallengeActions from "../hooks/useChallengeActions";
import useAuth from "../hooks/useAuth";
import ChallengeForm from "../components/ChallengeForm";
import FashionEntries from "../components/FashionEntries";
import api from "../services/api";

import "../styles/Challenge.css";

// manage our individual fashion challenge
function ManageChallenge() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { token, logout } = useAuth();

    const {
        challenge, setChallenge, loading, error, retry
    } = useChallenge(id);

    const {
        updateChallenge, deleteChallenge,
        submitting, error: actionError
    } = useChallengeActions();

    const [message, setMessage] = useState(
        location.state?.message || ""
    );

    const [publishing, setPublishing] = useState(false);
    const [competitionError, setCompetitionError] = useState("");

    async function handleUpdate(values) {
        setMessage("");
        setCompetitionError("");

        const data = await updateChallenge(id, values);

        if (data?.challenge) {
            setChallenge(data.challenge);
            setMessage("Challenge updated successfully.");
        }
    }

    async function handleDelete() {
        if (!window.confirm("Are you sure you want to delete this challenge?")) {
            return;
        }

        setMessage("");
        setCompetitionError("");

        const data = await deleteChallenge(id);

        if (data) {
            navigate("/dashboard", { replace: true });
        }
    }

    // publish or close our fashion competition
    async function handleCompetition(action) {
        const confirmation = action === "publish"
            ? "Publish this competition? Entries can no longer be edited."
            : "Close this competition? Voting will permanently end.";

        if (!window.confirm(confirmation)) return;

        setPublishing(true);
        setCompetitionError("");
        setMessage("");

        try {
            const data = await api.patch(
                `/competitions/${id}/${action}`,
                {},
                { token }
            );

            setChallenge((previous) => ({
                ...previous,
                ...data.competition
            }));

            setMessage(data.message);

            // retrieve our updated challenge and entries
            retry();
        } catch (error) {
            if (error.status === 401) logout();

            setCompetitionError(error.message);
        } finally {
            setPublishing(false);
        }
    }

    const busy = submitting || publishing;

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

                        {message && !actionError && !competitionError && (
                            <p className="message message-success" role="status">
                                {message}
                            </p>
                        )}

                        {(actionError || competitionError) && (
                            <p className="message message-error" role="alert">
                                {competitionError || actionError}
                            </p>
                        )}

                        <div className="card challenge-form-card">
                            <h2>Challenge Details</h2>

                            {challenge.status === "Draft" ? (
                                <ChallengeForm
                                    key={`${challenge._id}-${challenge.updatedAt}`}
                                    initialValues={challenge}
                                    onSubmit={handleUpdate}
                                    submitting={busy}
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

                        <FashionEntries
                            key={`${challenge._id}-${challenge.fashionType}-${challenge.status}`}
                            challenge={challenge}
                        />

                        <section className="card challenge-entry-section">
                            <h2>Competition Status</h2>

                            {challenge.status === "Draft" ? (
                                <>
                                    <p className="challenge-note">
                                        Add at least two fashion entries
                                        representing two different fashion
                                        houses before publishing.
                                    </p>

                                    <button
                                        className="btn btn-primary"
                                        onClick={() => handleCompetition("publish")}
                                        disabled={busy}
                                    >
                                        {publishing
                                            ? "Publishing..."
                                            : "Publish Competition"}
                                    </button>
                                </>
                            ) : challenge.status === "Active" ? (
                                <>
                                    <p className="challenge-note">
                                        Your competition is open for public voting.
                                    </p>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => handleCompetition("close")}
                                        disabled={busy}
                                    >
                                        {publishing
                                            ? "Closing..."
                                            : "Close Competition"}
                                    </button>
                                </>
                            ) : (
                                <p className="challenge-note">
                                    This competition has ended.
                                    Final results remain available.
                                </p>
                            )}
                        </section>

                        {challenge.status === "Draft" && (
                            <section className="card challenge-danger">
                                <h2>Delete Challenge</h2>

                                <p>
                                    Permanently remove this draft challenge.
                                    Associated entries must be removed first.
                                </p>

                                <button
                                    className="btn btn-danger"
                                    onClick={handleDelete}
                                    disabled={busy}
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
