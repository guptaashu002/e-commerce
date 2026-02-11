import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card h-100 p-3">
      {/* CLICKABLE PART */}
      <Link
        to={`/product/${product.id}`}
        className="text-decoration-none text-dark"
      >
        <img
          src={product.image}
          alt={product.title}
          height="150"
          style={{ objectFit: "contain" }}
        />

        <h6 className="mt-2">{product.title.substring(0, 40)}...</h6>
      </Link>

      {/* PRICE + BUTTON */}
      <div className="mt-2">
        <p className="fw-bold">₹ {product.price}</p>

        <button
          className="btn btn-primary w-100"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
