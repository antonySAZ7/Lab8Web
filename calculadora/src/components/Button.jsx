const Button = ({ label, onClick, className = "" }) => {
    return (
        <button
            id={`btn-${label}`}
            className={`calc-btn ${className}`}
            onClick={() => onClick(label)}
        >
            {label}
        </button>
    )
}

export default Button
