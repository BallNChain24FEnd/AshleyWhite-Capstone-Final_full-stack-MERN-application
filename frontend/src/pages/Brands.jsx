import { useBrand, useBrands } from "../hooks/useApi";
import { useState } from "react";
import BrandCard from "../components/BrandCard";
import BrandFilters from "../components/BrandFilters";
import "../styles/Brands.css";
import { Link, useParams } from "react-router-dom";
import { BrandHero, BrandTimeline, HistorySection } from "../components/BrandDetails";

// bring in our React state hook

// bring in our custom hook and components

// bring in our directory styles

// create our fashion house directory
function BrandDirectory() {
    const { brands, loading, error, retry } = useBrands();

    // store our selected filters
    const [search, setSearch] = useState("");
    const [fashionType, setFashionType] = useState("All Fashion");
    const [country, setCountry] = useState("");

    // create our country options from the backend data
    const countries = [...new Set(
        brands.map((brand) => brand.country)
    )].sort();

    // filter our fashion houses
    const filteredBrands = brands.filter((brand) => {
        const matchesSearch = brand.name.toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesType = fashionType === "All Fashion" ||
            brand.fashionTypes.includes(fashionType);

        const matchesCountry = !country ||
            brand.country === country;

        return matchesSearch && matchesType && matchesCountry;
    });

    // separate our featured and honorable mention brands
    const featured = filteredBrands.filter(
        (brand) => brand.category === "featured"
    );

    const honorableMentions = filteredBrands.filter(
        (brand) => brand.category === "honorable-mention"
    );

    // restore our default filters
    function resetFilters() {
        setSearch("");
        setFashionType("All Fashion");
        setCountry("");
    }

    return (
        <div className="section brand-directory">
            <div className="container">
                <header className="directory-heading">
                    <p className="eyebrow">The Archives</p>
                    <h1 className="section-title">Fashion Houses</h1>
                    <p className="section-description">
                        Explore the heritage, craftsmanship, and
                        cultural influence behind the world's most
                        iconic fashion houses.
                    </p>
                </header>

                {/* display our loading and error messages */}
                {loading && (
                    <p className="loading" role="status">
                        Loading fashion houses...
                    </p>
                )}

                {error && !loading && (
                    <div className="message message-error" role="alert">
                        <p>{error}</p>
                        <button className="btn btn-secondary" onClick={retry}>
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        <BrandFilters
                            search={search}
                            setSearch={setSearch}
                            fashionType={fashionType}
                            setFashionType={setFashionType}
                            country={country}
                            setCountry={setCountry}
                            countries={countries}
                            resetFilters={resetFilters}
                        />

                        <p className="brand-results" aria-live="polite">
                            {filteredBrands.length} fashion{" "}
                            {filteredBrands.length === 1 ? "house" : "houses"} found
                        </p>

                        {filteredBrands.length === 0 && (
                            <p className="empty-state">
                                No fashion houses match your filters.
                            </p>
                        )}

                        {featured.length > 0 && (
                            <section className="brand-group">
                                <h2>Iconic Fashion Houses</h2>
                                <div className="card-grid">
                                    {featured.map((brand) => (
                                        <BrandCard key={brand.slug} brand={brand} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {honorableMentions.length > 0 && (
                            <section className="brand-group">
                                <h2>Beyond the Runway</h2>
                                <div className="card-grid">
                                    {honorableMentions.map((brand) => (
                                        <BrandCard key={brand.slug} brand={brand} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

// make our directory available to other files
export { BrandDirectory };

// bring in our routing components

// bring in our custom hook and components



// bring in our history page styles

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
export { BrandHistory };
