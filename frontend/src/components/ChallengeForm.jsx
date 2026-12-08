// bring in our React hook and routing component
import { useState } from "react";
import { Link } from "react-router-dom";

// bring in our challenge options
import {
    challengeCategories,
    challengeFashionTypes,
    initialChallengeValues
} from "../data/challengeOptions";

// create our reusable challenge form
function ChallengeForm({
    initialValues = initialChallengeValues,
    onSubmit,
    submitting,
    submitLabel = "Create Challenge"
}) {
    const [form, setForm] = useState({
        title: initialValues.title,
        description: initialValues.description,
        category: initialValues.category,
        fashionType: initialValues.fashionType
    });

    const [validationError, setValidationError] = useState("");

    // update our controlled form fields
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    // validate and submit our challenge
    async function handleSubmit(event) {
        event.preventDefault();
        setValidationError("");

        if (!form.title.trim() || !form.description.trim()) {
            setValidationError(
                "Please enter a title and description."
            );
            return;
        }

        await onSubmit({
            ...form,
            title: form.title.trim(),
            description: form.description.trim()
        });
    }

    return (
        <form className="challenge-form" onSubmit={handleSubmit}>
            {validationError && (
                <p className="message message-error" role="alert">
                    {validationError}
                </p>
            )}

            <fieldset disabled={submitting}>
                <div className="form-group">
                    <label htmlFor="title" className="form-label">
                        Challenge Title
                    </label>

                    <input
                        id="title"
                        name="title"
                        className="form-control"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Enter your fashion challenge title"
                        maxLength={120}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description" className="form-label">
                        Description
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        className="form-control"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe your fashion competition"
                        maxLength={2000}
                        rows={5}
                        required
                    />
                </div>

                <div className="challenge-form-grid">
                    <div className="form-group">
                        <label htmlFor="category" className="form-label">
                            Competition Category
                        </label>

                        <select
                            id="category"
                            name="category"
                            className="form-control"
                            value={form.category}
                            onChange={handleChange}
                        >
                            {challengeCategories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fashionType" className="form-label">
                            Fashion Classification
                        </label>

                        <select
                            id="fashionType"
                            name="fashionType"
                            className="form-control"
                            value={form.fashionType}
                            onChange={handleChange}
                        >
                            {challengeFashionTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="challenge-form-actions">
                    <button type="submit" className="btn btn-primary">
                        {submitting ? "Saving..." : submitLabel}
                    </button>

                    <Link to="/dashboard" className="btn btn-secondary">
                        Cancel
                    </Link>
                </div>
            </fieldset>
        </form>
    );
}

export default ChallengeForm;
