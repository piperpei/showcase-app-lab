import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductDetail({ updateProduct, deleteProduct }) {
  const { id } = useParams(); // get product id from URL
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [origin, setOrigin] = useState("");
  const [price, setPrice] = useState("");

  // Fetch product on mount
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/products/${id}`);
        setProduct(res.data);
        setName(res.data.name);
        setDescription(res.data.description);
        setOrigin(res.data.origin);
        setPrice(res.data.price);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      }
    };

    fetchProduct();
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const updated = { name, description, origin, price: parseFloat(price) };
    updateProduct(id, updated);
    navigate("/products"); // redirect after update
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      navigate("/products"); // redirect after delete
    }
  };

  if (!product) return <p>Loading product...</p>;

  return (
    <div>
      <h1>Edit Product: {product.name}</h1>
      <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", width: "300px" }}>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

        <label>Description:</label>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />

        <label>Origin:</label>
        <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} />

        <label>Price:</label>
        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />

        <button type="submit" style={{ marginTop: "10px" }}>Update Product</button>
      </form>

      <button onClick={handleDelete} style={{ marginTop: "10px", color: "red" }}>
        Delete Product
      </button>
    </div>
  );
}