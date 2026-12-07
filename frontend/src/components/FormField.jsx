// create our reusable form field
function FormField({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    autoComplete,
    minLength,
    required = true
}) {
    return (
        <div className="form-group">
            <label htmlFor={name} className="form-label">
                {label}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete={autoComplete}
                minLength={minLength}
                required={required}
                className="form-control"
            />
        </div>
    );
}

// make our form field available to other files
export default FormField;
