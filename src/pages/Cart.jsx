import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card mb-3 p-3 d-flex flex-row align-items-center"
            >
              <img
                src={item.image}
                alt={item.title}
                width="80"
                style={{ objectFit: "contain" }}
              />

              <div className="ms-3 flex-grow-1">
                <h6>{item.title}</h6>
                <p>₹ {item.price}</p>

                <div>
                  <button
                    className="btn btn-sm btn-secondary me-2"
                    onClick={() => decreaseQty(item.id)}
                  >
                    -
                  </button>

                  {item.quantity}

                  <button
                    className="btn btn-sm btn-secondary ms-2"
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                className="btn btn-danger"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h4 className="mt-4">
            Total: ₹ {totalPrice.toFixed(2)}
          </h4>
        </>
      )}
    </div>
  );
};

export default Cart;