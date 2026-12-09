// create our fashion house introduction
function BrandHero({ brand }) {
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

// make our brand hero available to other files
export default BrandHero;
