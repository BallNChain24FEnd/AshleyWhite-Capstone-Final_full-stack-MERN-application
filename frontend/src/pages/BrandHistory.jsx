// bring in our routing components
import { Link, useParams } from "react-router-dom";

// bring in our custom hook and components
import useBrand from "../hooks/useBrand";
import BrandHero from "../components/BrandHero";
import BrandTimeline from "../components/BrandTimeline";
import HistorySection from "../components/HistorySection";

// bring in our history page styles
import "../styles/BrandHistory.css";

// create our dynamic fashion house history page
function BrandHistory() {
    const { slug } = useParams();
    const { brand, loading, error, notFound, retry } = useBrand(slug);

    // display our loading state
    if (loading) {
        return (
            <div className="section container">
                <p className="loading" role="status">
                    Loading fashion house history...
                </p>
            </div>
        );
    }

    // handle missing fashion houses
    if (notFound) {
        return (
            <div className="welcome">
                <h1>Fashion House Not Found</h1>
                <p>The requested fashion house could not be found.</p>
                <Link to="/brands" className="btn btn-secondary">
                    Back to Fashion Houses
                </Link>
            </div>
        );
    }

    // display our error state
    if (error || !brand) {
        return (
            <div className="section container">
                <div className="message message-error" role="alert">
                    <p>{error || "Unable to load fashion house history."}</p>
                    <button className="btn btn-secondary" onClick={retry}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="brand-history">
            <div className="container history-back">
                <Link to="/brands">&larr; Back to Fashion Houses</Link>
            </div>

            <BrandHero brand={brand} />

            <div className="container history-content">
                <HistorySection title="The Heritage" eyebrow="Origins and Legacy">
                    <img className="heritage-photo" src={`/images/brands/${brand.slug}/historical.jpeg`} alt={`${brand.name} heritage`} loading="lazy" />
                    <p>{brand.history}</p>
                </HistorySection>

                <HistorySection title="Signature Styles">
                    <ul className="signature-styles">
                        {brand.signatureStyles.map((style) => (
                            <li key={style}>{style}</li>
                        ))}
                    </ul>
                </HistorySection>

                <HistorySection title="Historical Milestones">
                    <BrandTimeline milestones={brand.milestones} />
                </HistorySection>

                <HistorySection title="Cultural Influence">
                    <p>{brand.culturalInfluence}</p>
                </HistorySection>

                <HistorySection title="Fashion Today">
                    <ul className="history-list">
                        {brand.currentFacts.map((fact) => (
                            <li key={fact}>{fact}</li>
                        ))}
                    </ul>
                    <h3>Creative Leadership</h3>
                    <p>{brand.creativeLeadership}</p>
                </HistorySection>

                <HistorySection title="Contributions to Society">
                    <p>{brand.societalImpact}</p>
                    <h3>Sustainability</h3>
                    <p>{brand.sustainability}</p>
                </HistorySection>

                <HistorySection title="Sources & Further Reading">
                    <ul className="history-list history-sources">
                        {brand.sources.map((source) => (
                            <li key={source}>{source}</li>
                        ))}
                    </ul>
                    <p className="history-updated">
                        Dataset last updated: {brand.lastUpdated}
                    </p>
                </HistorySection>

                {/* guide visitors back to our directory */}
                <section className="history-journey">
                    <h2>Continue Your Fashion Journey</h2>
                    <p>Discover more stories behind iconic fashion houses.</p>
                    <Link to="/brands" className="btn btn-secondary">
                        Explore More Fashion Houses
                    </Link>
                </section>
            </div>
        </div>
    );
}

// make our history page available to other files
export default BrandHistory;
