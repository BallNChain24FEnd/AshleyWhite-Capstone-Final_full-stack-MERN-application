// bring in Link from React Router
import { Link } from "react-router-dom";

// create a reusable fashion house card
function BrandCard({ brand }) {
    return (
        <article className="card brand-card">
            {/* display our fashion house identity */}
            <div className="brand-card-cover" style={{ backgroundImage: `linear-gradient(transparent, rgba(0,0,0,.85)), url(/images/brands/${brand.slug}/contemporary.jpeg)` }}>
                <p className="brand-cover-name">{brand.name}</p>
                <span>Established {brand.founded}</span>
            </div>

            <div className="brand-card-content">
                <p className="eyebrow">{brand.country}</p>

                <h3>{brand.name}</h3>

                <p className="brand-founder">
                    Founded by {brand.founder}
                </p>

                {/* display our fashion classifications */}
                <div className="brand-classifications">
                    {brand.fashionTypes.map((type) => (
                        <span key={type} className="brand-type">
                            {type}
                        </span>
                    ))}
                </div>

                <Link
                    to={`/brands/${brand.slug}`}
                    className="experience-link"
                >
                    Explore History &rarr;
                </Link>
            </div>
        </article>
    );
}

export { BrandCard };

// create our fashion house introduction
export function BrandHero({ brand }) {
    // store our main fashion house facts
    const facts = [
        { label: "Founder", value: brand.founder },
        { label: "Established", value: brand.founded },
        { label: "Country of Origin", value: brand.country },
        { label: "Headquarters", value: brand.headquarters }
    ];

    return (
        <>
            <header className="brand-history-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.85)), url(/images/brands/${brand.slug}/contemporary.jpeg)` }}>
                <div className="container">
                    <p className="eyebrow">
                        The Archives · {brand.country}
                    </p>

                    <h1>{brand.name}</h1>

                    <p className="brand-established">
                        Established {brand.founded}
                    </p>

                    {/* display our fashion classifications */}
                    <div className="brand-classifications">
                        {brand.fashionTypes.map((type) => (
                            <span key={type} className="brand-type">
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
            </header>

            {/* display our fashion house facts */}
            <div className="brand-facts">
                {facts.map(({ label, value }) => (
                    <div key={label} className="brand-fact">
                        <span>{label}</span>
                        <p>{value}</p>
                    </div>
                ))}
            </div>
        </>
    );
}

// create our reusable historical timeline
export function BrandTimeline({ milestones }) {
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

// create a reusable fashion history section
export function HistorySection({ title, eyebrow, children }) {
    return (
        <section className="history-section">
            {eyebrow && (
                <p className="eyebrow">{eyebrow}</p>
            )}

            <h2>{title}</h2>

            <div className="history-section-content">
                {children}
            </div>
        </section>
    );
}
