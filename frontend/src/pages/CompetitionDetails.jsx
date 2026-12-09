// bring in our React hook and routing components
import { useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";

// bring in our custom hooks and API service
import useCompetitions from "../hooks/useCompetitions";
import useBrands from "../hooks/useBrands";
import useAuth from "../hooks/useAuth";
import api from "../services/api";

import "../styles/Competitions.css";

// display our individual fashion competition
function CompetitionDetails() {
    const { id } = useParams();
    const location = useLocation();

    const {
        competition, entries, results,
        loading, error, retry
    } = useCompetitions(id);

    const { brands } = useBrands();

    const {
        user, token, isAuthenticated, logout,
        loading: authLoading
    } = useAuth();

    const [submitting, setSubmitting] = useState(false);
    const [voteError, setVoteError] = useState("");
    const [message, setMessage] = useState("");
    const [votedFor, setVotedFor] = useState("");

    // remember our vote for this user and competition
    const voteKey = `coutureVote:${user?._id}:${id}`;

    const hasVoted = Boolean(
        user && (
            votedFor === voteKey ||
            localStorage.getItem(voteKey)
        )
    );

    // submit our vote to the protected API
    async function handleVote(entryId) {
        if (!isAuthenticated || submitting || hasVoted) return;

        setSubmitting(true);
        setVoteError("");
        setMessage("");

        try {
            await api.post(
                `/competitions/${id}/vote`,
                { fashionEntryId: entryId },
                { token }
            );

            localStorage.setItem(voteKey, "true");
            setVotedFor(voteKey);
            setMessage("Thank you! Your vote has been recorded.");

            retry();
        } catch (error) {
            if (error.status === 401) logout();

            setVoteError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="section competition-page">
            <div className="container">
                <Link to="/challenges" className="challenge-back">
                    Back to The Runway
                </Link>

                {loading ? (
                    <p className="loading" role="status">
                        Loading competition...
                    </p>
                ) : error ? (
                    <div className="competition-header">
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
                ) : competition && (
                    <>
                        <header className="competition-header">
                            <p className="eyebrow">
                                {competition.category} | {competition.fashionType}
                            </p>

                            <h1>Who Wore It Best?</h1>
                            <h2>{competition.title}</h2>
                            <p>{competition.description}</p>

                            <span className={`challenge-status status-${competition.status.toLowerCase()}`}>
                                {competition.status}
                            </span>
                        </header>

                        {message && (
                            <p className="message message-success" role="status">
                                {message}
                            </p>
                        )}

                        {voteError && (
                            <p className="message message-error" role="alert">
                                {voteError}
                            </p>
                        )}

                        <div className="competition-comparison">
                            {entries.map((entry) => {
                                const result = results.find(
                                    (item) => item.fashionEntryId === entry._id
                                );

                                const percentage = result?.percentage ?? 0;

                                const brandName = brands.find(
                                    (brand) => brand.slug === entry.brandSlug
                                )?.name || entry.brandSlug;

                                return (
                                    <article key={entry._id} className="card comparison-card">
                                        <img
                                            src={entry.imageUrl}
                                            alt={entry.title}
                                            className="comparison-image"
                                        />

                                        <Link
                                            to={`/brands/${entry.brandSlug}`}
                                            className="comparison-brand"
                                        >
                                            {brandName}
                                        </Link>

                                        <h3>{entry.title}</h3>
                                        <p>{entry.description}</p>

                                        <div className="voting-results">
                                            <span className="vote-percentage">
                                                {percentage}%
                                            </span>

                                            <div
                                                className="vote-track"
                                                role="progressbar"
                                                aria-label={`${brandName} voting percentage`}
                                                aria-valuenow={percentage}
                                                aria-valuemin={0}
                                                aria-valuemax={100}
                                            >
                                                <div
                                                    className="vote-fill"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>

                                        {competition.status === "Active" && (
                                            authLoading ? (
                                                <p className="challenge-note">
                                                    Restoring your session...
                                                </p>
                                            ) : isAuthenticated ? (
                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => handleVote(entry._id)}
                                                    disabled={submitting || hasVoted}
                                                >
                                                    {hasVoted
                                                        ? "Vote Submitted"
                                                        : submitting
                                                            ? "Submitting..."
                                                            : `Vote for ${brandName}`}
                                                </button>
                                            ) : (
                                                <Link
                                                    to="/login"
                                                    state={{ from: location }}
                                                    className="btn btn-secondary"
                                                >
                                                    Sign In to Vote
                                                </Link>
                                            )
                                        )}
                                    </article>
                                );
                            })}
                        </div>

                        <p className="competition-note">
                            {competition.status === "Closed"
                                ? "Voting has ended. Explore the final results."
                                : "One vote per member. Choose your favorite fashion look."}
                        </p>
                    </>
                )}
            </div>
        </section>
    );
}

export default CompetitionDetails;
