import React from "react";
import {Link} from "react-router-dom";

function Categories() {
    const categories = [
        {name: "kitchen", img: "/images/kitchen.JPEG" },
        {name: "electronics", img: "/images/electronics.JPEG" },
        {name: "fitness", img: "/images/fitness.JPEG" },
        {name: "fashion", img: "/images/fashion.JPEG" },
        {name: "kids", img: "/images/kids.JPEG" },
    ];
    return (
        <section className="categories">
            <div className="categories-container">
                {categories.map((cat) => (
                    <Link key={cat.name} to={`/category/${cat.name}`} style={{ textDecoration: "none", color: "inherit" }}>
                        <div className="categories-card">
                            <img src= {cat.img} alt={cat.name} />
                            <p>{cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}</p>
                        </div>
                    </Link>
                    ))}
            </div>
        </section>
    );
}

export default Categories;

