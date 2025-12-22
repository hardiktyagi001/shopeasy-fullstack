import React, { useEffect, useState } from "react";
import Header from "../components/header";
import Categories from "../components/CategoryCard";
import Products from "../components/ProductCard";
import Footer from "../components/footer";
import HeroSlider from "../components/HeroSlider";
import BannerWithCategory from "../components/Bannerfashion";
import ScrollSignup from "../components/ScrollSignup";
import ProductAd from "../components/ProductAd";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("http://127.0.0.1:5000/api/products");
                if (!res.ok) throw new Error("Failed to fetch products");
                const data = await res.json();
                setProducts(data);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError("Unable to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <>
            <Header />
            <Categories />
            <HeroSlider />

            {loading ? (
                <h2 style={{ textAlign: "center", marginTop: "20px" }}>Loading products...</h2>
            ) : error ? (
                <h2 style={{ textAlign: "center", color: "red", marginTop: "20px" }}>{error}</h2>
            ) : (
                <Products products={products} />
            )}
            <BannerWithCategory />
            <ProductAd />
            <ScrollSignup />
            <Footer />
        </>
    );
}

export default Home;