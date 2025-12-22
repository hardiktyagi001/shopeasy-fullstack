import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BannerWithCategory = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Fetch fashion products from your backend
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/category/fashion")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching fashion products:", err));
  }, []);

  return (
    <section className="banner-category-section">
      {/* Left: Banner Image */}
      <div
        className="banner-side"
        onClick={() => navigate("/category/fashion")}
      >
        <img
          src="/images/fashionhero.webp"
          alt="Fashion Sale"
          className="banner-side-image"
        />
        <div className="banner-side-overlay">
          <h2>Latest Fashion Trends</h2>
          <p>Up to 50% Off!</p>
        </div>
      </div>

      {/* Right: Product list */}
      <div className="category-side">
        <h3 className="category-title">Top Fashion Picks</h3>
        <div className="category-grid">
          {products.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="category-card"
              onClick={() => navigate(`/product/${p.id}`)}
            >
              <img src={`/images/${p.image}`} alt={p.name} />
              <p>{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BannerWithCategory;