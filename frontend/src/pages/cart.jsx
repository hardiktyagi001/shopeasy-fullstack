import React, { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/cart", {
        credentials: "include",
      });

      const data = await res.json();
      setCart(data.products || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/remove_from_cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId }),
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        // Remove from UI cart
        const updatedCart = cart.filter((item) => item.id !== productId);
        setCart(updatedCart);

        // Recalculate total from updated cart
        const newTotal = updatedCart.reduce((sum, item) => sum + item.price, 0);
        setTotal(newTotal);
      }
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {loading ? (
        <p>Loading your cart...</p>
      ) : cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table" border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img
                      src={`http://127.0.0.1:5000/static/images/${product.image}`}
                      alt={product.name}
                      width="70"
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>₹{product.price}</td>
                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(product.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-total">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;