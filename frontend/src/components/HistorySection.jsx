// create a reusable fashion history section
function HistorySection({ title, eyebrow, children }) {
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

// make our history section available to other files
export default HistorySection;
