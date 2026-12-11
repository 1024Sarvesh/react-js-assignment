function ProductCard({ name, price }) {
  return (
    <div className="rounded-xl border p-5 shadow-sm">
      <h2 className="text-lg font-bold">{name}</h2>
      <p className="mt-2 text-green-600">₹{price}</p>
    </div>
  );
}

export default ProductCard;