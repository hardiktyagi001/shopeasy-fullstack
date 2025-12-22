import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

import "../styles/ProductPage.css"


const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(""); // For gallery

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/product/${id}`);
        if (!res.ok) throw new Error("Failed to load product");

        const data = await res.json();

        // Fallback — if backend gives only product.image
        let images = [];

        if (data.images) {
          images = data.images; // Array from backend (future)
        } else if (data.image) {
          images = [data.image]; // Single image fallback
        }

        setProduct({ ...data, images });

        // Set default main image
        setActiveImage(images[0]);

        fetchSimilarProducts(data.category);
      } catch (err) {
        setError("Product not found or server error");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const fetchSimilarProducts = async (category) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/products");
      const data = await res.json();
      const filtered = data.filter(
        (p) => p.category === category && p.id !== parseInt(id)
      );
      setSimilarProducts(filtered);
    } catch (err) {
      console.error("Error fetching similar products:", err);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/add_to_cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ product_id: productId }),
      });

      const data = await res.json();
      if (data.success) {
        alert("✅ Product added to cart!");
      } else {
        alert("❌ Failed to add to cart.");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  if (loading) return <h2 className="loading-text">Loading...</h2>;
  if (error) return <h2 className="error-text">{error}</h2>;
  if (!product) return <h2 className="error-text">Product not found</h2>;

  return (
    <>
      <Header />

      <div className="product-page">
        <div className="product-container">

          {/* ------------------ IMAGE GALLERY ------------------ */}
          <div className="product-gallery">

            {/* Main Big Image */}
            <div className="main-image-box">
              <img
                src={`/images/${activeImage}`}
                alt={product.name}
                className="main-product-image"
              />
            </div>

            {/* Thumbnails */}
            <div className="thumbnail-row">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={`/images/${img}`}
                  alt={product.name}
                  className={`thumbnail-img ${
                    activeImage === img ? "active-thumb" : ""
                  }`}
                  onClick={() => setActiveImage(img)}
                />
              ))}
            </div>
          </div>

          {/* ------------------ PRODUCT DETAILS ------------------ */}
          <div className="product-details">
            <h2 className="product-title">{product.name}</h2>
            <p className="product-price">₹{product.price}</p>

            <div className="offer-section">
              <h4>Available Offers</h4>
              <ul>
                <li>💳 <b>Bank Offer:</b> 10% Instant Discount on HDFC Bank Cards</li>
                <li>🏷️ <b>Special Price:</b> Get extra ₹200 off</li>
                <li>💰 <b>Cashback:</b> Flat ₹100 cashback on Paytm UPI</li>
                <li>🛍️ <b>No Cost EMI:</b> Starting from ₹499/month</li>
              </ul>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="cart-actions">
              <label htmlFor="quantity">Quantity:</label>
              <input type="number" id="quantity" defaultValue={1} min="1" />

              <button
                onClick={() => handleAddToCart(product.id)}
                className="add-to-cart-btn"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="product-extra-info">
          <h3>Product Details</h3>
          <p>{product.description || "No additional details available."}</p>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="similar-products">
            <h3>Similar Products</h3>
            <div className="similar-grid">
              {similarProducts.map((p) => (
                <Link to={`/product/${p.id}`} key={p.id} className="similar-card">
                  <img src={`/images/${p.image}`} alt={p.name} />
                  <h4>{p.name}</h4>
                  <p>₹{p.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default ProductPage;