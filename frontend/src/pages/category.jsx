import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import "../styles/styles.css"; 

function CategoryPage() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/category/${categoryName}`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, [categoryName]);

  return (
    <>
      <Header />
      <div className="category-page">
        <h2 className="category-title">{categoryName.toUpperCase()} Products</h2>

        {products.length === 0 ? (
          <p className="no-products">No products found.</p>
        ) : (
          <div className="product-list">
            {products.map(p => (
              <div key={p.id} className="product-card">
                <Link to={`/product/${p.id}`} className="product-link">
                  <div className="product-image-wrapper">
                    <img src={`/images/${p.image}`} alt={p.name} className="product-image" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{p.name}</h3>
                    <p className="product-price">₹{p.price}</p>
                  </div>
                </Link>
                <button className="add-to-cart-btn" onClick={() => addToCart(p.id)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

function addToCart(productId) {
  fetch("http://127.0.0.1:5000/api/add_to_cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ product_id: productId }),
  })
    .then(res => res.json())
    .then(data => alert(data.message || "Added to cart!"))
    .catch(err => console.error(err));
}

export default CategoryPage;