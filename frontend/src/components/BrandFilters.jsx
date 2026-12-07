// bring in our existing fashion classifications
import { fashionTypes } from "../data/homeContent";

// create our reusable brand filters
function BrandFilters({
    search,
    setSearch,
    fashionType,
    setFashionType,
    country,
    setCountry,
    countries,
    resetFilters
}) {
    return (
        <div className="brand-filters">
            {/* search for a fashion house */}
            <div className="form-group">
                <label htmlFor="brand-search" className="form-label">
                    Search Fashion Houses
                </label>

                <input
                    id="brand-search"
                    type="search"
                    className="form-control"
                    placeholder="Search by fashion house name..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            {/* filter by country */}
            <div className="form-group">
                <label htmlFor="brand-country" className="form-label">
                    Country
                </label>

                <select
                    id="brand-country"
                    className="form-control"
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                >
                    <option value="">All Countries</option>

                    {countries.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            {/* filter by fashion classification */}
            <div
                className="brand-filter-types"
                role="group"
                aria-label="Fashion classification"
            >
                {["All Fashion", ...fashionTypes.filter(
                    (type) => type !== "All Fashion"
                )].map((type) => (
                    <button
                        key={type}
                        type="button"
                        className={`btn ${
                            fashionType === type
                                ? "btn-primary"
                                : "btn-secondary"
                        }`}
                        aria-pressed={fashionType === type}
                        onClick={() => setFashionType(type)}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <button
                type="button"
                className="reset-filters"
                onClick={resetFilters}
            >
                Reset Filters
            </button>
        </div>
    );
}

// make our filters available to other files
export default BrandFilters;
