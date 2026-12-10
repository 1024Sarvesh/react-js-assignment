function Card({ children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition">
      {children}
    </div>
  );
}

export default Card;