import Card from "../common/Card";
import Button from "../common/Button";

function ProductCard({ name, price, category }) {
  return (
    <Card>

      <div className="text-center">

        <div className="bg-gray-100 rounded-lg p-8 text-5xl">
          📦
        </div>

        <h3 className="text-xl font-bold mt-4">
          {name}
        </h3>

        <p className="text-gray-500 mt-2">
          {category}
        </p>

        <p className="text-blue-950 font-bold text-lg my-3">
          ₹{price}
        </p>

        <Button onClick={() => alert(`${name} added to cart!`)}>
          Add to Cart
        </Button>

      </div>

    </Card>
  );
}

export default ProductCard;