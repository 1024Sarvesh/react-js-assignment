function Alert({ message, type = "info" }) {
  const styles = {
    info: "bg-blue-100 text-blue-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-800",
    error: "bg-red-100 text-red-700",
  };

  return (
    <div className={`rounded-lg p-4 ${styles[type] || styles.info}`}>
      {message}
    </div>
  );
}

export default Alert;