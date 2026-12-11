function Button1({ label, variant = "primary" }) {
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-600 text-white hover:bg-gray-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-green-600 text-white hover:bg-green-700",
  };

  return (
    <button
      className={`rounded-lg px-5 py-2 font-semibold m-1 ${styles[variant] || styles.primary}`}
    >
      {label}
    </button>
  );
}

export default Button1;