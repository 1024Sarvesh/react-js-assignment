function Badge({ children }) {
  return (
    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
      {children}
    </span>
  );
}

export default Badge;