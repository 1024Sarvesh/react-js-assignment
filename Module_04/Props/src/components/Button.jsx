function Button({ label }) {
  return (
    <button className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 m-1">
      {label}
    </button>
  );
}

export default Button;