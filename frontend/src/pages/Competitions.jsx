import { useBrands, useCompetitions } from "../hooks/useApi";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import api from "../services/api";
import { challengeCategories, challengeFashionTypes } from "../data/challengeOptions";
import "../styles/Competitions.css";
import useAuth from "../hooks/useAuth";

// bring in our React hooks and routing component

// bring in our custom hooks and fashion options



// display our public fashion competitions
function Competitions() {
    const {
        competitions, loading, error, retry
    } = useCompetitions();

    const { brands } = useBrands();

    const [category, setCategory] = useState("");
    const [fashionType, setFashionType] = useState("");
    const [brandSlug, setBrandSlug] = useState("");
    const [brandMatches, setBrandMatches] = useState([]);
    const [brandLoading, setBrandLoading] = useState(false);
    const [brandError, setBrandError] = useState("");

    // retrieve competitions for our selected fashion house
    useEffect(() => {
        if (!brandSlug) return;

        const controller = new AbortController();

        async function filterByBrand() {
            setBrandLoading(true);
            setBrandError("");

            try {
                const data = await api.get(
                    `/competitions?brandSlug=${encodeURIComponent(brandSlug)}`,
                    { signal: controller.signal }
                );

                if (!controller.signal.aborted) {
                    setBrandMatches(data.map((item) => item._id));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setBrandError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setBrandLoading(false);
                }
            }
        }

        filterByBrand();

        return () => controller.abort();
    }, [brandSlug]);

    // filter our published competitions
    const filteredCompetitions = competitions.filter((item) =>
        (!category || item.category === category) &&
        (!fashionType || item.fashionType === fashionType) &&
        (!brandSlug || brandMatches.includes(item._id))
    );

    function resetFilters() {
        setCategory("");
        setFashionType("");
        setBrandSlug("");
    }

    return (
        <section className="section competition-page">
            <div className="container">
                <header className="competition-header runway-banner">
                    <p className="eyebrow">The Runway</p>
                    <h1>Who Wore It Best?</h1>

                    <p>
                        Celebrate fashion artistry, compare iconic looks,
                        and vote for your favorite fashion house.
                    </p>
                </header>

                <div className="card competition-filters">
                    <div className="form-group">
                        <label htmlFor="category" className="form-label">
                            Competition Category
                        </label>

                        <select
                            id="category"
                            className="form-control"
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                        >
                            <option value="">All Categories</option>

                            {challengeCategories.map((item) => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fashion-type" className="form-label">
                            Fashion Classification
                        </label>

                        <select
                            id="fashion-type"
                            className="form-control"
                            value={fashionType}
                            onChange={(event) => setFashionType(event.target.value)}
                        >
                            <option value="">All Classifications</option>

                            {challengeFashionTypes.map((item) => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="brand" className="form-label">
                            Fashion House
                        </label>

                        <select
                            id="brand"
                            className="form-control"
                            value={brandSlug}
                            onChange={(event) => setBrandSlug(event.target.value)}
                        >
                            <option value="">All Fashion Houses</option>

                            {brands.map((brand) => (
                                <option key={brand.slug} value={brand.slug}>
                                    {brand.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>
                </div>

                {loading || (brandSlug && brandLoading) ? (
                    <p className="loading" role="status">
                        Loading competitions...
                    </p>
                ) : error || (brandSlug && brandError) ? (
                    <div className="competition-header">
                        <p className="message message-error" role="alert">
                            {error || brandError}
                        </p>

                        <button
                            className="btn btn-secondary"
                            onClick={() => {
                                resetFilters();
                                retry();
                            }}
                        >
                            Try Again
                        </button>
                    </div>
                ) : filteredCompetitions.length === 0 ? (
                    <p className="empty-state">
                        No competitions match your selection.
                    </p>
                ) : (
                    <div className="card-grid">
                        {filteredCompetitions.map((item) => (
                            <article key={item._id} className="card competition-card">
                                <p className="eyebrow">{item.category}</p>

                                <h2>{item.title}</h2>
                                <p>{item.description}</p>

                                <p className="challenge-note">
                                    {item.fashionType} | {item.status}
                                </p>

                                <Link
                                    to={`/challenges/${item._id}`}
                                    className="btn btn-primary"
                                >
                                    {item.status === "Active"
                                        ? "Explore & Vote"
                                        : "View Results"}
                                </Link>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export { Competitions };

// bring in our React hook and routing components

// bring in our custom hooks and API service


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

export { CompetitionDetails };
