import React from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";

import Home from "./pages/home";
import Signup from "./pages/signup";
import SearchResults from "./pages/SearchResult";
import Login from "./pages/login";
import ProductPage from "./pages/ProductPage";
import AddProduct from "./pages/addproducts";
import AdminProducts from "./pages/AdminProducts";
import Cart from "./pages/cart";
import CategoryPage from "./pages/category";

import "./styles/styles.css"

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/search" element={<SearchResults products={products} />} />
                <Route path="/product/:id" element={<ProductPage products={products} onAddToCart={handleAddToCart} />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/admin-products" element={<AdminProducts />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/category/:categoryName" element={<CategoryPage />} />
            </Routes>
        </BrowserRouter>
    );
}

const productsData = [
    { id:1, name: "Tshirt", price:499},
    { id:2, name: "Jeans", price:499}
];

const products = productsData;
const handleAddToCart = (product) => {
    console.log("Added to cart:", product.name);
};

export default App;
