// bring in our React state hook
import { useState } from "react";

// bring in our custom hook and components
import useBrands from "../hooks/useBrands";
import BrandCard from "../components/BrandCard";
import BrandFilters from "../components/BrandFilters";

// bring in our directory styles
import "../styles/Brands.css";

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
export default BrandDirectory;
