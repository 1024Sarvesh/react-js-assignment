function Button({ children, onClick, variant = "primary", type = "button" }) {
    const styles = {
        primary: "bg-blue-900 text-white hover:bg-blue-800",
        secondary: "bg-orange-500 text-white hover:bg-orange-600",
        outline: "border border-blue-900 text-blue-900 hover:bg-blue-50",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`px-5 py-3 rounded-lg font-semibold transition ${styles[variant]}`}
        >
            {children}
        </button>
    );
}

export default Button;