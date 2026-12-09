// bring in our React hooks and routing component
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// bring in our custom hooks and fashion options
import useCompetitions from "../hooks/useCompetitions";
import useBrands from "../hooks/useBrands";
import api from "../services/api";

import {
    challengeCategories,
    challengeFashionTypes
} from "../data/challengeOptions";

import "../styles/Competitions.css";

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

export default Competitions;
