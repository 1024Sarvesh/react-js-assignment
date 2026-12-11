function Availability({ available }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold ${
        available
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {available ? "Available" : "Not Available"}
    </span>
  );
}

export default Availability;