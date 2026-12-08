// display our user's challenge statistics
function DashboardStats({ challenges }) {
    const statistics = [
        {
            label: "My Challenges",
            value: challenges.length
        },
        {
            label: "Active",
            value: challenges.filter(
                (challenge) => challenge.status === "Active"
            ).length
        },
        {
            label: "Drafts",
            value: challenges.filter(
                (challenge) => challenge.status === "Draft"
            ).length
        },
        {
            label: "Closed",
            value: challenges.filter(
                (challenge) => challenge.status === "Closed"
            ).length
        }
    ];

    return (
        <section
            className="dashboard-stats"
            aria-label="Challenge statistics"
        >
            {statistics.map((statistic) => (
                <article
                    key={statistic.label}
                    className="card stat-card"
                >
                    <p className="stat-value">
                        {statistic.value}
                    </p>

                    <h2 className="stat-label">
                        {statistic.label}
                    </h2>
                </article>
            ))}
        </section>
    );
}

export default DashboardStats;
