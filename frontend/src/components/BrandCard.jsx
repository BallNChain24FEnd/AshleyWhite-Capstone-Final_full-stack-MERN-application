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

// make our brand card available to other files
export default BrandCard;
