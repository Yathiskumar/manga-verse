import './Button.css'

function Button({
    children,
    variant = 'primary',
    size = 'normal',
    type = 'button',
    onClick,
    disabled = false,
    className = ''
}) {
    const classes = [
        'btn',
        `btn-${variant}`,
        size === 'sm' && 'btn-sm',
        size === 'icon' && 'btn-icon',
        className
    ].filter(Boolean).join(' ')

    return (
        <button
            type={type}
            className={classes}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    )
}

export default Button
