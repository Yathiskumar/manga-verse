import './FormInput.css'

function FormInput({
    label,
    type = 'text',
    id,
    value,
    onChange,
    placeholder,
    required = false,
    error = null,
    ...props
}) {
    const isTextarea = type === 'textarea'
    const InputComponent = isTextarea ? 'textarea' : 'input'

    return (
        <div className="form-group">
            {label && (
                <label className="form-label" htmlFor={id}>
                    {label}{required && ' *'}
                </label>
            )}
            <InputComponent
                type={isTextarea ? undefined : type}
                className="form-input"
                id={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                {...props}
            />
            {error && <p className="form-error show">{error}</p>}
        </div>
    )
}

export default FormInput
