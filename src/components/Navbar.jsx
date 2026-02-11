import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cartItems } = useContext(CartContext);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link to="/" className="navbar-brand">
        E-Shop
      </Link>

      <Link to="/cart" className="btn btn-warning">
        Cart ({totalItems})
      </Link>
    </nav>
  );
};

export default Navbar;
