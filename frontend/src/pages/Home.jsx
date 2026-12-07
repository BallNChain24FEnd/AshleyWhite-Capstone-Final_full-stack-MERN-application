// create our home page
function Home() {
    return (
        <section className="welcome">
            <p className="eyebrow">
                The Global Fashion Experience
            </p>

            <h1>Couture Culture</h1>

            <p className="tagline">
                Where Fashion Meets Culture
            </p>

            <p className="description">
                Discover the heritage, artistry, and influence
                behind the world's most iconic fashion houses.
            </p>

            {/* temporary development message */}
            <p className="development-status">
                The experience is coming to life.
            </p>
        </section>
    );
}

// make our home page available to other files
export default Home;
