// bring in our React hook and fashion options
import { useState } from "react";
import { challengeFashionTypes } from "../data/challengeOptions";

// create our reusable fashion entry form
function FashionEntryForm({
    challenge,
    brands,
    entry,
    submitting,
    onSubmit,
    onCancel
}) {
    // match our entry classification to its challenge
    const fashionTypes = challengeFashionTypes.filter(
        (type) =>
            type !== "All Fashion" &&
            (challenge.fashionType === "All Fashion" ||
                type === challenge.fashionType)
    );

    const [form, setForm] = useState({
        title: entry?.title || "",
        description: entry?.description || "",
        brandSlug: entry?.brandSlug || "",
        fashionType: entry?.fashionType || fashionTypes[0],
        imageUrl: entry?.imageUrl || ""
    });

    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    // validate our entry before submitting
    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!form.title.trim() || !form.description.trim()) {
            setError("Please enter a title and description.");
            return;
        }

        try {
            const url = new URL(form.imageUrl.trim());

            if (!["http:", "https:"].includes(url.protocol) ||
                url.username || url.password) {
                throw new Error();
            }
        } catch {
            setError("Please enter a valid HTTP or HTTPS image URL.");
            return;
        }

        await onSubmit({
            ...form,
            title: form.title.trim(),
            description: form.description.trim(),
            imageUrl: form.imageUrl.trim()
        });
    }

    return (
        <form className="challenge-form" onSubmit={handleSubmit}>
            {error && (
                <p className="message message-error" role="alert">
                    {error}
                </p>
            )}

            <fieldset disabled={submitting}>
                <div className="form-group">
                    <label htmlFor="entry-title" className="form-label">
                        Entry Title
                    </label>
                    <input
                        id="entry-title"
                        name="title"
                        className="form-control"
                        value={form.title}
                        onChange={handleChange}
                        maxLength={120}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="entry-description" className="form-label">
                        Description
                    </label>
                    <textarea
                        id="entry-description"
                        name="description"
                        className="form-control"
                        value={form.description}
                        onChange={handleChange}
                        maxLength={2000}
                        required
                    />
                </div>

                <div className="challenge-form-grid">
                    <div className="form-group">
                        <label htmlFor="entry-brand" className="form-label">
                            Fashion House
                        </label>
                        <select
                            id="entry-brand"
                            name="brandSlug"
                            className="form-control"
                            value={form.brandSlug}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a Fashion House</option>

                            {brands.map((brand) => (
                                <option key={brand.slug} value={brand.slug}>
                                    {brand.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="entry-type" className="form-label">
                            Fashion Classification
                        </label>
                        <select
                            id="entry-type"
                            name="fashionType"
                            className="form-control"
                            value={form.fashionType}
                            onChange={handleChange}
                        >
                            {fashionTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="entry-image" className="form-label">
                        Image URL
                    </label>
                    <input
                        id="entry-image"
                        name="imageUrl"
                        type="url"
                        className="form-control"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="https://example.com/fashion-image.jpg"
                        maxLength={2048}
                        required
                    />
                </div>

                <div className="challenge-form-actions">
                    <button type="submit" className="btn btn-primary">
                        {submitting
                            ? "Saving..."
                            : entry
                                ? "Save Entry"
                                : "Add Entry"}
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </fieldset>
        </form>
    );
}

export default FashionEntryForm;
