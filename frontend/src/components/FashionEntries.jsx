// bring in our React hook and routing component
import { useState } from "react";
import { Link } from "react-router-dom";

// bring in our custom hooks and reusable form
import useFashionEntries from "../hooks/useFashionEntries";
import useBrands from "../hooks/useBrands";
import FashionEntryForm from "./FashionEntryForm";

// manage our challenge's fashion entries
function FashionEntries({ challenge }) {
    const {
        entries, loading, submitting, error, retry,
        createEntry, updateEntry, deleteEntry
    } = useFashionEntries(challenge._id);

    const {
        brands,
        loading: brandsLoading,
        error: brandsError,
        retry: retryBrands
    } = useBrands();

    const [formOpen, setFormOpen] = useState(false);
    const [editingEntry, setEditingEntry] = useState(null);
    const [message, setMessage] = useState("");

    const isDraft = challenge.status === "Draft";

    function openForm(entry = null) {
        setEditingEntry(entry);
        setMessage("");
        setFormOpen(true);
    }

    function closeForm() {
        setFormOpen(false);
        setEditingEntry(null);
    }

    // create or update our fashion entry
    async function handleSubmit(values) {
        setMessage("");

        const data = editingEntry
            ? await updateEntry(editingEntry._id, values)
            : await createEntry(values);

        if (data) {
            setMessage(editingEntry
                ? "Fashion entry updated successfully."
                : "Fashion entry added successfully.");

            closeForm();
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this fashion entry?")) return;

        setMessage("");

        const data = await deleteEntry(id);

        if (data) {
            closeForm();
            setMessage("Fashion entry deleted successfully.");
        }
    }

    return (
        <section className="card challenge-entry-section">
            <div className="entry-toolbar">
                <h2>Fashion Entries ({entries.length})</h2>

                {isDraft && !formOpen && !loading && (
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => openForm()}
                        disabled={submitting || brandsLoading || Boolean(brandsError)}
                    >
                        + Add Fashion Entry
                    </button>
                )}
            </div>

            {!isDraft && (
                <p className="challenge-note">
                    Published competition entries are read-only.
                </p>
            )}

            {message && !error && (
                <p className="message message-success" role="status">
                    {message}
                </p>
            )}

            {error && (
                <div>
                    <p className="message message-error" role="alert">
                        {error}
                    </p>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={retry}
                        disabled={submitting}
                    >
                        Reload Entries
                    </button>
                </div>
            )}

            {isDraft && brandsError && (
                <div>
                    <p className="message message-error" role="alert">
                        {brandsError}
                    </p>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={retryBrands}
                    >
                        Reload Fashion Houses
                    </button>
                </div>
            )}

            {isDraft && brandsLoading && (
                <p className="loading">Loading fashion houses...</p>
            )}

            {isDraft && formOpen && !brandsLoading && !brandsError && (
                <FashionEntryForm
                    key={editingEntry?._id || "new-entry"}
                    challenge={challenge}
                    brands={brands}
                    entry={editingEntry}
                    submitting={submitting}
                    onSubmit={handleSubmit}
                    onCancel={closeForm}
                />
            )}

            {loading ? (
                <p className="loading" role="status">
                    Loading fashion entries...
                </p>
            ) : entries.length === 0 ? (
                !error && (
                    <p className="empty-state">
                        No fashion entries have been added yet.
                    </p>
                )
            ) : (
                <div className="card-grid entry-grid">
                    {entries.map((entry) => (
                        <article key={entry._id} className="card entry-card">
                            <img
                                src={entry.imageUrl}
                                alt={entry.title}
                                className="entry-image"
                                loading="lazy"
                            />

                            <h3>{entry.title}</h3>

                            <Link
                                to={`/brands/${entry.brandSlug}`}
                                className="entry-brand"
                            >
                                {brands.find(
                                    (brand) => brand.slug === entry.brandSlug
                                )?.name || entry.brandSlug}
                            </Link>

                            <p>{entry.description}</p>

                            <p className="challenge-note">
                                {entry.fashionType} | {entry.status}
                            </p>

                            {isDraft && entry.status !== "Published" && (
                                <div className="challenge-form-actions">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => openForm(entry)}
                                        disabled={submitting || formOpen || brandsLoading || Boolean(brandsError)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(entry._id)}
                                        disabled={submitting || formOpen}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default FashionEntries;
