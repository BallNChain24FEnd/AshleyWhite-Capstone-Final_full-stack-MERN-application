// import application-specific styles
import "./App.css";

// main application component
function App() {
    return (
        <main className="app">
            {/* Couture Culture welcome section */}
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
        </main>
    );
}

// make the App component available throughout the application
export default App;