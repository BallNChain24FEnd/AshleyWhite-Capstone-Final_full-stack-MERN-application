// bring in our React hook and routing component
import { useState } from "react";
import { Link } from "react-router-dom";

// bring in our custom hooks
import useAuth from "../hooks/useAuth";
import useChallenges from "../hooks/useChallenges";

// bring in our dashboard components and styles
import DashboardStats from "../components/DashboardStats";
import ChallengeCard from "../components/ChallengeCard";
import "../styles/Dashboard.css";

// create our personal fashion dashboard
function Dashboard() {
    const { user } = useAuth();
    const { challenges, loading, error, retry } = useChallenges();

    const [statusFilter, setStatusFilter] = useState("All");

    // filter our challenges by their current status
    const filteredChallenges = challenges.filter(
        (challenge) =>
            statusFilter === "All" ||
            challenge.status === statusFilter
    );

    return (
        <section className="dashboard section">
            <div className="container">
                <header className="dashboard-header">
                    <p className="eyebrow">
                        Your Personal Fashion Experience
                    </p>

                    <h1>The Atelier</h1>

                    <h2>Welcome, {user?.username}</h2>

                    <p>
                        Curate your vision. Create your challenges.
                        Celebrate fashion.
                    </p>
                </header>

                {loading ? (
                    <p className="loading" role="status">
                        Loading your fashion challenges...
                    </p>
                ) : error ? (
                    <div className="dashboard-error">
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
                ) : (
                    <>
                        <DashboardStats challenges={challenges} />

                        <div className="dashboard-toolbar">
                            <h2 className="section-title">
                                My Fashion Challenges
                            </h2>

                            <Link
                                to="/dashboard/create"
                                className="btn btn-primary"
                            >
                                + Create Challenge
                            </Link>
                        </div>

                        <div className="dashboard-filter">
                            <label
                                htmlFor="challenge-status"
                                className="form-label"
                            >
                                Filter by Status
                            </label>

                            <select
                                id="challenge-status"
                                className="form-control"
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value)
                                }
                            >
                                <option value="All">All Challenges</option>
                                <option value="Draft">Draft</option>
                                <option value="Active">Active</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>

                        {filteredChallenges.length > 0 ? (
                            <div className="card-grid">
                                {filteredChallenges.map((challenge) => (
                                    <ChallengeCard
                                        key={challenge._id}
                                        challenge={challenge}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <h3>
                                    {challenges.length === 0
                                        ? "Your Atelier Awaits"
                                        : "No Matching Challenges"}
                                </h3>

                                <p>
                                    {challenges.length === 0
                                        ? "Create your first fashion challenge to begin."
                                        : "Select another status to view your challenges."}
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}

export default Dashboard;
