import React from "react";
import { useNavigate } from "react-router-dom";

import "../styles/ProductAd.css"

const ProductAd = () => {
  const navigate = useNavigate();

  const ads = [
    { id: 1, image: "/images/jackethero.webp", link: "/product/1" },
    { id: 2, image: "/images/lakmehero.webp", link: "/product/2" },
    { id: 3, image: "/images/kitchenhero.webp", link: "/product/3" },
    { id: 4, image: "/images/jeanshero.webp", link: "/product/4" },
    { id: 5, image: "/images/mensshoehero.webp", link: "/product/5" },
    { id: 6, image: "/images/speakerhero.webp", link: "/product/6" },
  ];

  return (
    <section className="product-ad-section">
      <div className="product-ad-grid">
        {ads.map((ad) => (
          <div
            key={ad.id}
            className="ad-card"
            onClick={() => navigate(ad.link)}
          >
            <img src={ad.image} alt="Ad Banner" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductAd;