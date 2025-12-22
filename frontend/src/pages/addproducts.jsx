import React, { useState } from "react";

function AddProduct() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const res = await fetch("http://127.0.0.1:5000/api/add_product", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    price: parseFloat(price),
                    image,
                    description,
                    category,
                }),
            });

            const data = await res.json();
            
            if (res.ok) {
                alert(" Product added successfully!");

                setName("");
                setPrice("");
                setImage("");
                setDescription("");
                setCategory("");
            } else {
                alert(` ${data.message || "Error adding product"}`);
            }
        } catch (err) {
            console.error("Error adding product:", err);
            alert("Server error, please try again.");
        } finally {
            setLoading(false)
        }
    };

    return (
        <div className="admin-add-container">
            <div className="admin-add-card">
            <h2 className="admin-add-title">Add New Product</h2>

            <form onSubmit={handleSubmit} className="admin-add-form">
                <div className="admin-add-group">
                <label htmlFor="name">Product Name</label>
                <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                />
                </div>

                <div className="admin-add-group">
                <label htmlFor="price">Price ($)</label>
                <input
                type="number"
                id="price"
                value={price}
                placeholder="Enter product price"
                onChange={(e) => setPrice(e.target.value)}
                required
                />
                </div>

                <div className="admin-add-group">
                <label htmlFor="image">Image Filename</label>
                <input
                type="text"
                id="image"
                value={image}
                placeholder="example.jpg"
                onChange={(e) => setImage(e.target.value)}
                required
                />
                </div>

                <div className="admin-add-group">
                 <label htmlFor="description">Description</label>
                <textarea
                id="description"
                value={description}
                placeholder="Write a short description..."
                onChange={(e) => setDescription(e.target.value)}
                required
                />
                </div>

                <div className="admin-add-group">
                 <label htmlFor="category">Category</label>
                <input
                type="text"
                id="category"
                value={category}
                placeholder="Enter Category (e.g. electronics)"
                onChange={(e) => setCategory(e.target.value)}
                required
                />
                </div>

                <button type="submit" className="admin-add-btn" disabled={loading}>
                    {loading ? "Adding Product...": "Add Product"}
                 </button>
            </form>
            </div>
        </div>
    );
}

export default AddProduct;