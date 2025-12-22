import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

import "../styles/ProductCard.css"

function Products({ products }) {
  const [wishlist, setWishlist] = useState([]);
  const scrollRef = useRef(null);

  // Add to cart logic
  const handleAddToCart = async (productId) => {
    try{
      const res = await fetch("http://127.0.0.1:5000/api/add_to_cart", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        credentials: "include",
        body: JSON.stringify({ product_id: productId }),
    });

    const data = await res.json();

    if (data.success) {
      // Visual confirmation
      alert("🛒 Added to cart!");
    } else {
      alert("❌ Failed to add product.");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong.");
  }
};


  // Wishlist toggle
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Scroll buttons
  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 250; // adjust how much it scrolls
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="products-section">
      <div className="products-container">
        <h2 className="products-title">Top Picks For You</h2>

        <div className="products-carousel-wrapper">
          <button className="scroll-btn left" onClick={() => scroll("left")}>
            &#10094;
          </button>

          <div className="products-scroll" ref={scrollRef}>
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image-wrapper">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={`/images/${product.image}`}
                      alt={product.name}
                      className="product-image"
                    />
                  </Link>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="25"
                    height="25"
                    onClick={() => toggleWishlist(product.id)}
                    style={{
                      cursor: "pointer",
                      fill: wishlist.includes(product.id) ? "red" : "transparent",
                      stroke: "red",
                      strokeWidth: 2,
                      transition: "transform 0.3s ease, fill 0.3s ease",
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                    }}
                    className="wishlist-heart"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                             2 5.42 4.42 3 7.5 3 9.24 3 10.91 3.81 12 5.08 
                             13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5 
                             c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>

                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">₹{product.price}</p>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(product.id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="scroll-btn right" onClick={() => scroll("right")}>
            &#10095;
          </button>
        </div>
      </div>
    </section>
  );
}

export default Products;