// create our reusable historical timeline
function BrandTimeline({ milestones }) {
    return (
        <ol className="brand-timeline">
            {milestones.map(({ year, event }) => (
                <li
                    key={`${year}-${event}`}
                    className="timeline-item"
                >
                    <span className="timeline-year">
                        {year}
                    </span>

                    <p>{event}</p>
                </li>
            ))}
        </ol>
    );
}

// make our timeline available to other files
export default BrandTimeline;
