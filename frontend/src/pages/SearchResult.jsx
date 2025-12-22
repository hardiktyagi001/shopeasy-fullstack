import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const SearchResults = ({ products }) => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const query = params.get("q");

    return (
        <div className="search-results-container">
            <h2>Search Results for "{query}"</h2>

            {products && products.lenght > 0 ? (
                <div className="product-grid">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            <Link to={`/product/${product.id}`}>
                            <img 
                            src={`/images/${product.image}`} 
                            alt={product.name}
                            />
                            <h3>{product.name}</h3>
                            <p>${product.price}</p>
                            </Link>
                            </div>
                        ))}
                        </div>
            ) : (
                <p>No products found for "{query}".</p>
            )}
        </div>
    );
};

export default SearchResults;