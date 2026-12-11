function ProductList({ products }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <div
                    key={product.id}
                    className="rounded-xl border bg-white p-5 shadow-sm"
                >
                    <h2 className="font-bold">{product.name}</h2>
                    <p className="mt-2 text-green-600">₹{product.price}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;