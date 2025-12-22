import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null); // store product being edited
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/products", {
        credentials: "include",
      });
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      alert("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product); // open edit form
    setMessage("");
  };

  const handleChange = (e) => {
    setEditingProduct({ ...editingProduct, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `http://127.0.0.1:5000/api/update_product/${editingProduct.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(editingProduct),
        }
      );
      const data = await res.json();
      if (data.success) {
        setMessage("✅ Product updated successfully!");
        fetchProducts(); // refresh table
        setEditingProduct(null); // close edit form
      } else {
        setMessage("❌ Failed to update product.");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Error updating product.");
    }
  };

  return (
    <div className="admin-products-container">
      <div className="admin-header-section">
        <h1 className="admin-title">Admin Panel</h1>
        <p className="admin-panel-subsection">Products List</p>
        <br />
        <Link to="/add-product" className="admin-add-btn">Add Product</Link>
      </div>

      {loading ? (
        <p className="admin-loading">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="admin-empty">No products found.</p>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Image</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>${p.price}</td>
                  <td>{p.image}</td>
                  <td>{p.category}</td>
                  <td>
                    <button onClick={() => handleEditClick(p)}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Product Form */}
      {editingProduct && (
        <div className="edit-product-form">
          <h2>Edit Product ID: {editingProduct.id}</h2>
          {message && <p>{message}</p>}
          <form onSubmit={handleUpdate}>
            <input
              type="text"
              name="name"
              value={editingProduct.name}
              onChange={handleChange}
              placeholder="Product Name"
            />
            <input
              type="number"
              name="price"
              value={editingProduct.price}
              onChange={handleChange}
              placeholder="Price"
            />
            <input
              type="text"
              name="image"
              value={editingProduct.image}
              onChange={handleChange}
              placeholder="Image URL"
            />
            <input
              type="text"
              name="category"
              value={editingProduct.category}
              onChange={handleChange}
              placeholder="Category"
            />
            <textarea
              name="description"
              value={editingProduct.description}
              onChange={handleChange}
              placeholder="Description"
            />
            <button type="submit">Update Product</button>
            <button type="button" onClick={() => setEditingProduct(null)}>Cancel</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;